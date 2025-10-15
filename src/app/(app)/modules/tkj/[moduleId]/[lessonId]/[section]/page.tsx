
"use client";

import { tkjModules, type Lesson, type Module } from "@/lib/data-tkj";
import { slugify } from "@/lib/utils";
import { notFound, useParams } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code, FileText, FlaskConical, ListChecks, PlayCircle, Network } from "lucide-react";
import { CodeBlock } from "@/components/code-block";

const sectionContent = {
  materi: {
    title: "Materi Ajar",
    icon: <FileText className="mr-2 h-5 w-5" />,
    content: (lesson: Lesson) => (
      <div className="prose prose-lg max-w-none dark:prose-invert">
        <h2>Tujuan Pembelajaran</h2>
        <p>Setelah menyelesaikan modul ini, siswa diharapkan dapat: {lesson.description}</p>
        
        <h2>Pokok Bahasan</h2>
        <ul>
          <li>Konsep dasar {lesson.title.toLowerCase()}.</li>
          <li>Peralatan yang dibutuhkan.</li>
          <li>Langkah-langkah konfigurasi.</li>
          <li>Studi kasus dan implementasi.</li>
        </ul>

        <h2>Video Pembelajaran</h2>
        <div className="aspect-video w-full overflow-hidden rounded-lg border">
            <div className="flex h-full w-full items-center justify-center bg-secondary text-muted-foreground">
                <PlayCircle className="mr-2 h-16 w-16" />
                <span>Video akan segera tersedia</span>
            </div>
        </div>
      </div>
    ),
  },
  praktikum: {
    title: "Praktikum",
    icon: <FlaskConical className="mr-2 h-5 w-5" />,
    content: (lesson: Lesson) => (
      <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Panduan Praktikum: {lesson.title}</CardTitle>
                <CardDescription>Ikuti langkah-langkah di bawah ini untuk menyelesaikan sesi praktikum.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <h3 className="font-semibold">Langkah 1: Persiapan Alat dan Bahan</h3>
                    <p className="text-muted-foreground">Siapkan router, switch, kabel UTP, dan dua buah PC/Laptop.</p>
                </div>
                 <div>
                    <h3 className="font-semibold">Langkah 2: Konfigurasi Awal</h3>
                    <p className="text-muted-foreground">Lakukan konfigurasi dasar pada router sesuai dengan topologi yang diberikan.</p>
                    <CodeBlock code={`enable\nconfigure terminal\nhostname Router-TKJ\n...`} className="mt-2"/>
                </div>
                 <div>
                    <h3 className="font-semibold">Langkah 3: Pengujian</h3>
                    <p className="text-muted-foreground">Lakukan ping dari PC-1 ke PC-2 untuk memastikan konektivitas.</p>
                </div>
                <Button><ListChecks className="mr-2 h-4 w-4"/> Tandai Selesai</Button>
            </CardContent>
        </Card>
      </div>
    ),
  },
  simulasi: {
    title: "Simulasi",
    icon: <PlayCircle className="mr-2 h-5 w-5" />,
    content: (lesson: Lesson) => (
       <div className="space-y-6 text-center">
            <div className="flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Network className="h-8 w-8" />
                </div>
            </div>
            <h2 className="text-2xl font-bold">Simulasi Interaktif: {lesson.title}</h2>
            <p className="text-muted-foreground">Uji pemahaman Anda dengan simulasi jaringan virtual berikut. Drag-and-drop perangkat dan konfigurasikan!</p>
             <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed bg-secondary/50">
                <p className="text-muted-foreground">Area Simulasi Jaringan (Segera Hadir)</p>
            </div>
            <Button>Mulai Simulasi</Button>
        </div>
    ),
  },
};

export default function LessonSectionPage({
  params,
}: {
  params: { moduleId: string; lessonId: string; section: string };
}) {
  const { moduleId, lessonId, section } = params;

  if (typeof section !== 'string' || !(section in sectionContent)) {
    notFound();
  }

  const module: Module | undefined = tkjModules.find((m) => m.id === moduleId);
  const lesson: Lesson | undefined = module?.lessons.find(
    (l) => slugify(l.title) === lessonId
  );

  if (!module || !lesson) {
    notFound();
  }
  
  const currentSection = sectionContent[section as keyof typeof sectionContent];

  return (
    <div className="space-y-8">
       <div>
        <p className="text-primary font-semibold">{module.title}</p>
        <h1 className="font-headline text-3xl font-semibold tracking-tight md:text-4xl">
          {lesson.title}
        </h1>
        <p className="mt-2 text-muted-foreground">
          {lesson.description}
        </p>
      </div>

       <Card>
        <CardHeader>
             <CardTitle className="flex items-center">
                {currentSection.icon}
                <span>{currentSection.title}</span>
            </CardTitle>
        </CardHeader>
        <CardContent>
          {currentSection.content(lesson)}
        </CardContent>
      </Card>
      
       <Card>
        <CardHeader>
            <CardTitle>Tugas dan Penilaian</CardTitle>
            <CardDescription>Kerjakan tugas berikut untuk mengukur pemahaman Anda tentang materi ini.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <p>1. Buatlah laporan praktikum berdasarkan langkah-langkah yang telah Anda lakukan.</p>
            <p>2. Jelaskan fungsi dari setiap perintah konfigurasi yang digunakan.</p>
            <Button variant="outline">Upload Tugas</Button>
        </CardContent>
       </Card>
    </div>
  );
}
