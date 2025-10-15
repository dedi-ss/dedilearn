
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
import { Search, Save, ArrowUpDown } from "lucide-react";
import { studentData } from "@/lib/data";

type Student = (typeof studentData)[0];
type SortKey = keyof Student | 'no';

export function PenilaianClient() {
  const [searchTerm, setSearchTerm] = React.useState("");
  const [sortConfig, setSortConfig] = React.useState<{ key: SortKey; direction: 'ascending' | 'descending' } | null>({ key: 'no', direction: 'ascending' });

  const filteredStudents = React.useMemo(() => 
    studentData.filter((student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase())
    ), [searchTerm]);

  const sortedStudents = React.useMemo(() => {
    let sortableItems = [...filteredStudents];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        let aValue: any;
        let bValue: any;

        if (sortConfig.key === 'no') {
          aValue = filteredStudents.indexOf(a);
          bValue = filteredStudents.indexOf(b);
        } else {
          aValue = a[sortConfig.key as keyof Student];
          bValue = b[sortConfig.key as keyof Student];
        }

        if (aValue === null) return 1;
        if (bValue === null) return -1;
        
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
  }, [filteredStudents, sortConfig]);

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
    if (sortConfig.direction === 'ascending') {
      return <ArrowUpDown className="ml-2 h-4 w-4" />;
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
                   <Button variant="ghost" onClick={() => requestSort('name')}>
                    Nama Siswa
                    {getSortIcon('name')}
                  </Button>
                </TableHead>
                <TableHead className="w-[150px]">
                  <Button variant="ghost" onClick={() => requestSort('score')}>
                    Skor
                    {getSortIcon('score')}
                  </Button>
                </TableHead>
                <TableHead className="w-[150px]">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedStudents.map((student, index) => (
                <TableRow key={student.id}>
                  <TableCell>{studentData.findIndex(s => s.id === student.id) + 1}</TableCell>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      defaultValue={student.score ?? ""}
                      placeholder="N/A"
                      className="h-8"
                      disabled={student.status === "Selesai"}
                    />
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        student.status === "Selesai" ? "default" : "secondary"
                      }
                      className={
                        student.status === "Selesai"
                          ? "bg-green-500/20 text-green-700 hover:bg-green-500/30"
                          : ""
                      }
                    >
                      {student.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <div className="flex justify-end">
        <Button>
          <Save className="mr-2 h-4 w-4" />
          Simpan Penilaian
        </Button>
      </div>
    </div>
  );
}
