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
import { Search, Save } from "lucide-react";
import { studentData } from "@/lib/data";

type Student = (typeof studentData)[0];

export function PenilaianClient() {
  const [searchTerm, setSearchTerm] = React.useState("");
  
  const filteredStudents = studentData.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
                <TableHead className="w-[50px]">No</TableHead>
                <TableHead>Nama Siswa</TableHead>
                <TableHead className="w-[150px]">Skor</TableHead>
                <TableHead className="w-[150px]">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student, index) => (
                <TableRow key={student.id}>
                  <TableCell>{index + 1}</TableCell>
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
