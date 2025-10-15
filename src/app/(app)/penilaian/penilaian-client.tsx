
"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Save, ArrowUpDown, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, doc, updateDoc } from "firebase/firestore";
import { updateDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { Skeleton } from "@/components/ui/skeleton";

type Student = {
  id: string;
  fullName: string;
  email: string;
  role: string;
  score?: number | null;
  status: 'Selesai' | 'Belum Selesai';
};

type SortKey = keyof Student | 'no';

export function PenilaianClient() {
  const { toast } = useToast();
  const firestore = useFirestore();

  const usersQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "users");
  }, [firestore]);

  const { data: rawStudents, isLoading: isLoadingStudents } = useCollection(usersQuery);

  const [students, setStudents] = React.useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [sortConfig, setSortConfig] = React.useState<{ key: SortKey; direction: 'ascending' | 'descending' } | null>({ key: 'no', direction: 'ascending' });

  React.useEffect(() => {
    if (rawStudents) {
      const processedStudents = rawStudents
        .filter((user: any) => user.role === 'student')
        .map((user: any) => ({
          ...user,
          score: user.score ?? null,
          status: user.score !== undefined && user.score !== null ? 'Selesai' : 'Belum Selesai',
        }));
      setStudents(processedStudents);
    }
  }, [rawStudents]);
  
  const studentListForSorting = React.useMemo(() => {
    if (!rawStudents) return [];
    return rawStudents.filter((user: any) => user.role === 'student');
  }, [rawStudents]);


  const handleScoreChange = (studentId: string, newScore: string) => {
    const scoreValue = newScore === "" ? null : Number(newScore);
    setStudents(prevStudents =>
      prevStudents.map(student =>
        student.id === studentId ? { ...student, score: scoreValue } : student
      )
    );
  };

  const handleSave = (studentId: string) => {
    const student = students.find(s => s.id === studentId);
    if (!student || student.score === null || !firestore) return;

    const studentRef = doc(firestore, "users", studentId);
    updateDocumentNonBlocking(studentRef, { score: student.score });
    
    setStudents(prevStudents => 
      prevStudents.map(s => 
        s.id === studentId ? { ...s, status: 'Selesai' as 'Selesai' | 'Belum Selesai' } : s
      )
    );

    toast({
      title: "Penilaian Disimpan",
      description: `Skor untuk ${student.fullName} telah berhasil disimpan.`,
    });
  };

  const handleSaveAll = () => {
    if (!firestore) return;
    students.forEach(student => {
        if (student.score !== null && student.score !== undefined) {
             const originalStudent = rawStudents?.find((s: any) => s.id === student.id);
             if (originalStudent && originalStudent.score !== student.score) {
                const studentRef = doc(firestore, "users", student.id);
                updateDocumentNonBlocking(studentRef, { score: student.score });
             }
        }
    });
    toast({
      title: "Semua Perubahan Disimpan",
      description: "Semua skor siswa yang diubah telah berhasil disimpan.",
    });
  };

  const filteredStudents = React.useMemo(() =>
    students.filter((student) =>
      student.fullName.toLowerCase().includes(searchTerm.toLowerCase())
    ), [searchTerm, students]);

  const sortedStudents = React.useMemo(() => {
    let sortableItems = [...filteredStudents];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        let aValue: any;
        let bValue: any;

        if (sortConfig.key === 'no') {
          aValue = studentListForSorting.findIndex(s => s.id === a.id);
          bValue = studentListForSorting.findIndex(s => s.id === b.id);
        } else {
          aValue = a[sortConfig.key as keyof Student];
          bValue = b[sortConfig.key as keyof Student];
        }

        if (aValue === null || aValue === undefined) return 1;
        if (bValue === null || bValue === undefined) return -1;
        
        if (aValue < bValue) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [filteredStudents, sortConfig, studentListForSorting]);

  const requestSort = (key: SortKey) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key: SortKey) => {
    if (!sortConfig || sortConfig.key !== key) {
      return <ArrowUpDown className="ml-2 h-4 w-4 opacity-50" />;
    }
    return <ArrowUpDown className="ml-2 h-4 w-4" />;
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">
            Filter Penilaian
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-2">
              <label htmlFor="pilih-modul" className="text-sm font-medium">
                Pilih Modul
              </label>
              <Select>
                <SelectTrigger id="pilih-modul">
                  <SelectValue placeholder="Pilih Modul" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="coding">Coding</SelectItem>
                  <SelectItem value="ai">AI</SelectItem>
                  <SelectItem value="tkj">TKJ</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label
                htmlFor="pilih-penilaian"
                className="text-sm font-medium"
              >
                Pilih Jenis Penilaian
              </label>
              <Select>
                <SelectTrigger id="pilih-penilaian">
                  <SelectValue placeholder="Pilih Jenis Penilaian" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="praktik">Tugas Praktik</SelectItem>
                  <SelectItem value="teori">Ujian Teori</SelectItem>
                  <SelectItem value="projek">Projek Akhir</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Daftar Siswa</CardTitle>
          <div className="relative mt-4">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cari siswa..."
              className="w-full pl-8 md:w-1/3"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">
                  <Button variant="ghost" onClick={() => requestSort('no')}>
                    No
                    {getSortIcon('no')}
                  </Button>
                </TableHead>
                <TableHead>
                   <Button variant="ghost" onClick={() => requestSort('fullName')}>
                    Nama Siswa
                    {getSortIcon('fullName')}
                  </Button>
                </TableHead>
                <TableHead className="w-[150px]">
                  <Button variant="ghost" onClick={() => requestSort('score')}>
                    Skor
                    {getSortIcon('score')}
                  </Button>
                </TableHead>
                <TableHead className="w-[150px]">Status</TableHead>
                <TableHead className="w-[100px] text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoadingStudents ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-5 w-5" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-[200px]" /></TableCell>
                    <TableCell><Skeleton className="h-8 w-full" /></TableCell>
                    <TableCell><Skeleton className="h-6 w-[100px] rounded-full" /></TableCell>
                    <TableCell className="text-right"><Skeleton className="h-8 w-8" /></TableCell>
                  </TableRow>
                ))
              ) : (
                sortedStudents.map((student, index) => (
                  <TableRow key={student.id}>
                    <TableCell>{studentListForSorting.findIndex(s => s.id === student.id) + 1}</TableCell>
                    <TableCell className="font-medium">{student.fullName}</TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        value={student.score ?? ""}
                        onChange={(e) => handleScoreChange(student.id, e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                              handleSave(student.id);
                          }
                        }}
                        placeholder="N/A"
                        className="h-8"
                        max={100}
                        min={0}
                      />
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          student.status === "Selesai" ? "default" : "secondary"
                        }
                        className={
                          student.status === "Selesai"
                            ? "bg-green-500/20 text-green-700 hover:bg-green-500/30 dark:bg-green-500/10 dark:text-green-400 dark:hover:bg-green-500/20"
                            : ""
                        }
                      >
                        {student.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" onClick={() => handleSave(student.id)} disabled={student.score === null}>
                          <Save className="h-4 w-4"/>
                          <span className="sr-only">Simpan</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <div className="flex justify-end">
        <Button onClick={handleSaveAll}>
          <Save className="mr-2 h-4 w-4" />
          Simpan Semua Penilaian
        </Button>
      </div>
    </div>
  );
}
