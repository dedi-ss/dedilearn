
"use client";

import { tkjModules, type Lesson, type Module } from "@/lib/data-tkj";
import { slugify } from "@/lib/utils";
import { notFound, useParams } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, FlaskConical, PlayCircle, Network, ListChecks, ArrowLeft, ArrowRight, UploadCloud } from "lucide-react";
import { CodeBlock } from "@/components/code-block";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

// Helper function to get YouTube embed URL
const getYoutubeEmbedUrl = (url: string) => {
  if (!url) return "";
  try {
    const videoId = new URL(url).searchParams.get("v");
    return videoId ? `https://www.youtube.com/embed/${videoId}` : "";
  } catch (error) {
    console.error("Invalid YouTube URL:", url);
    return "";
  }
};


const sectionDetails: any = {
  'topologi-dan-arsitektur-jaringan': {
    materi: (lesson: Lesson) => (
      <div className="prose prose-lg max-w-none dark:prose-invert">
        <h3>Tujuan Pembelajaran</h3>
        <p>Setelah menyelesaikan modul ini, siswa diharapkan dapat membandingkan berbagai jenis topologi jaringan (Bus, Star, Ring, Mesh, Tree) dan menjelaskan kelebihan serta kekurangannya. Siswa juga akan memahami model referensi OSI dan TCP/IP sebagai dasar arsitektur jaringan.</p>
        
        <h3>Video Pembelajaran</h3>
        <div className="aspect-video w-full overflow-hidden rounded-lg border">
            <iframe
              className="h-full w-full"
              src={getYoutubeEmbedUrl("https://www.youtube.com/watch?v=LANW3m7T-4k")}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
        </div>

        <h3>Pokok Bahasan</h3>
        <p>Arsitektur dan topologi jaringan adalah fondasi dari semua komunikasi digital. Memahami bagaimana perangkat terhubung dan berkomunikasi satu sama lain adalah langkah pertama untuk menjadi seorang ahli jaringan. Topologi fisik mendefinisikan tata letak kabel dan perangkat keras, sementara topologi logis mendefinisikan bagaimana data bergerak melalui jaringan.</p>
        <ul>
          <li><strong>Topologi Star:</strong> Semua perangkat terhubung ke sebuah hub atau switch pusat. Mudah untuk menambah atau menghapus perangkat, dan kegagalan satu perangkat tidak mempengaruhi yang lain.</li>
          <li><strong>Topologi Bus:</strong> Semua perangkat terhubung ke satu kabel utama (backbone). Implementasinya murah, tetapi jika kabel utama rusak, seluruh jaringan akan mati.</li>
          <li><strong>Model OSI:</strong> Sebuah model konseptual dengan 7 lapisan yang menstandarkan fungsi komunikasi jaringan, mulai dari lapisan fisik hingga aplikasi.</li>
        </ul>
      </div>
    ),
    praktikum: (lesson: Lesson) => (
      <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Praktikum: Desain Topologi Jaringan</CardTitle>
                <CardDescription>Gunakan software simulasi (misalnya Cisco Packet Tracer) untuk mendesain dua topologi jaringan yang berbeda untuk sebuah kantor kecil.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <h3 className="font-semibold">Langkah 1: Desain Topologi Star</h3>
                    <p className="text-muted-foreground">Buat topologi Star dengan 1 Switch, 4 PC, dan 1 Server. Hubungkan semua perangkat ke Switch menggunakan kabel Straight-Through.</p>
                </div>
                 <div>
                    <h3 className="font-semibold">Langkah 2: Konfigurasi IP Address</h3>
                    <p className="text-muted-foreground">Berikan alamat IP statis pada setiap PC dan Server dalam jaringan 192.168.1.0/24. Contoh untuk PC-1:</p>
                    <CodeBlock code={`IP Address: 192.168.1.1\nSubnet Mask: 255.255.255.0\nDefault Gateway: 192.168.1.254`} className="mt-2"/>
                </div>
                 <div>
                    <h3 className="font-semibold">Langkah 3: Pengujian Konektivitas</h3>
                    <p className="text-muted-foreground">Lakukan perintah `ping` dari satu PC ke PC lainnya dan ke Server untuk memastikan semua perangkat dapat berkomunikasi.</p>
                </div>
                <Button><ListChecks className="mr-2 h-4 w-4"/> Tandai Selesai</Button>
            </CardContent>
        </Card>
      </div>
    ),
    simulasi: (lesson: Lesson) => (
       <div className="space-y-6 text-center">
            <div className="flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Network className="h-8 w-8" />
                </div>
            </div>
            <h2 className="text-2xl font-bold">Simulasi Interaktif: Membangun Jaringan Virtual</h2>
            <p className="text-muted-foreground">Drag-and-drop perangkat di bawah ini untuk membangun topologi jaringan bus. Hubungkan perangkat dan lihat bagaimana data mengalir!</p>
             <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed bg-secondary/50 p-4">
                <p className="text-muted-foreground">Area Simulasi Jaringan (Segera Hadir)</p>
            </div>
            <Button>Mulai Simulasi</Button>
        </div>
    ),
  },
  'subnetting-dan-cidr': {
     materi: (lesson: Lesson) => (
      <div className="prose prose-lg max-w-none dark:prose-invert">
        <h3>Tujuan Pembelajaran</h3>
        <p>Siswa akan mampu menghitung subnet mask, network address, broadcast address, dan jumlah host yang valid untuk sebuah jaringan IP menggunakan metode Subnetting dan CIDR.</p>
        
        <h3>Video Pembelajaran</h3>
        <div className="aspect-video w-full overflow-hidden rounded-lg border">
            <iframe
              className="h-full w-full"
              src={getYoutubeEmbedUrl("https://www.youtube.com/watch?v=s_Ntt6eTn9s")}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
        </div>

        <h3>Pokok Bahasan</h3>
        <p>Subnetting adalah proses memecah sebuah jaringan IP yang besar menjadi beberapa sub-jaringan (subnet) yang lebih kecil. Ini penting untuk efisiensi dan keamanan jaringan.</p>
        <ul>
          <li><strong>Biner dan Notasi Desimal Bertitik:</strong> Memahami konversi antara bilangan biner dan desimal adalah kunci untuk subnetting.</li>
          <li><strong>CIDR (Classless Inter-Domain Routing):</strong> Notasi yang lebih fleksibel (misal, /24) yang menggantikan sistem kelas A, B, C. Angka setelah '/' menunjukkan jumlah bit yang digunakan untuk network prefix.</li>
          <li><strong>Perhitungan Subnet:</strong> Belajar formula untuk menentukan jumlah subnet dan jumlah host per subnet berdasarkan subnet mask yang dipilih.</li>
        </ul>
      </div>
    ),
     praktikum: (lesson: Lesson) => (
      <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Praktikum: Perhitungan Subnetting</CardTitle>
                <CardDescription>Lengkapi tabel subnetting untuk alamat jaringan 192.168.10.0/26.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               <p className="text-muted-foreground">Untuk jaringan <strong>192.168.10.0/26</strong>, hitunglah:</p>
               <ul className="list-disc space-y-2 pl-5 text-sm">
                  <li>Subnet Mask</li>
                  <li>Jumlah Subnet</li>
                  <li>Jumlah Host per Subnet</li>
                  <li>Network Address dan Broadcast Address untuk 2 subnet pertama.</li>
                </ul>
                <p className="pt-4 font-semibold">Gunakan Cisco Packet Tracer untuk mengimplementasikan salah satu subnet dan uji konektivitas antar host.</p>
                <Button><ListChecks className="mr-2 h-4 w-4"/> Tandai Selesai</Button>
            </CardContent>
        </Card>
      </div>
    ),
     simulasi: (lesson: Lesson) => (
       <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center">Kalkulator Subnetting Interaktif</h2>
            <p className="text-muted-foreground text-center">Masukkan alamat IP dan notasi CIDR untuk melihat detail subnet secara otomatis.</p>
            <Card className="max-w-md mx-auto">
              <CardContent className="pt-6">
                <div className="space-y-4">
                   <div className="space-y-2">
                      <label htmlFor="ip-address" className="text-sm font-medium">Alamat IP</label>
                      <input id="ip-address" placeholder="Contoh: 192.168.1.1" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
                    </div>
                    <div className="space-y-2">
                       <label htmlFor="cidr" className="text-sm font-medium">Notasi CIDR</label>
                       <input id="cidr" placeholder="Contoh: /24" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"/>
                    </div>
                    <Button className="w-full">Hitung</Button>
                </div>
              </CardContent>
            </Card>
        </div>
    ),
  },
  // Add more lesson content here...
};

const getSectionContent = (lessonSlug: string, section: string, lesson: Lesson) => {
  const content = sectionDetails[lessonSlug]?.[section];
  if (content) {
    return content(lesson);
  }
  
  // Default content if specific content is not defined
  return (
    <div className="text-center text-muted-foreground">
      <FileText className="mx-auto h-12 w-12" />
      <h3 className="mt-4 text-lg font-semibold">Konten Segera Hadir</h3>
      <p>Materi untuk bagian ini sedang dalam pengembangan.</p>
    </div>
  );
};


export default function LessonSectionPage() {
  const params = useParams();
  const { moduleId, lessonId, section } = params;

  if (typeof section !== 'string' || !['materi', 'praktikum', 'simulasi'].includes(section)) {
    notFound();
  }

  const module: Module | undefined = tkjModules.find((m) => m.id === moduleId);
  const lesson: Lesson | undefined = module?.lessons.find(
    (l) => slugify(l.title) === lessonId
  );

  if (!module || !lesson) {
    notFound();
  }
  
  const sections = [
    { id: 'materi', label: 'Materi Ajar', icon: <FileText className="mr-2 h-5 w-5" /> },
    { id: 'praktikum', label: 'Praktikum', icon: <FlaskConical className="mr-2 h-5 w-5" /> },
    { id: 'simulasi', label: 'Simulasi', icon: <PlayCircle className="mr-2 h-5 w-5" /> }
  ];

  const currentSectionIndex = sections.findIndex(s => s.id === section);

  return (
    <div className="space-y-8">
       <div className="flex items-center justify-between">
         <Link href={`/modules/tkj`}>
            <Button variant="outline"><ArrowLeft className="mr-2 h-4 w-4" /> Kembali ke Modul</Button>
        </Link>
        <div className="text-right">
            <p className="text-primary font-semibold">{module.title}</p>
            <h1 className="font-headline text-3xl font-semibold tracking-tight md:text-4xl">
            {lesson.title}
            </h1>
        </div>
      </div>
      
       <Card>
        <CardHeader>
             <div className="flex space-x-1 rounded-md bg-muted p-1">
                {sections.map(s => (
                     <Link href={`/modules/tkj/${module?.id}/${slugify(lesson.title)}/${s.id}`} key={s.id} className="w-full">
                        <Button variant={section === s.id ? "default" : "ghost"} className="w-full justify-center">
                            {s.icon} {s.label}
                        </Button>
                    </Link>
                ))}
            </div>
        </CardHeader>
        <CardContent className="min-h-[400px]">
          {getSectionContent(slugify(lesson.title), section, lesson)}
        </CardContent>
      </Card>
      
       <Card>
        <CardHeader>
            <CardTitle>Tugas dan Penilaian</CardTitle>
            <CardDescription>Kerjakan tugas berikut untuk mengukur pemahaman Anda tentang materi ini.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-start space-x-4 rounded-lg border p-4">
                <ListChecks className="h-6 w-6 text-primary mt-1"/>
                <div>
                    <h4 className="font-semibold">Tugas Praktikum: Laporan dan Analisis</h4>
                    <p className="text-muted-foreground text-sm">1. Buatlah laporan praktikum dalam format .pdf berdasarkan langkah-langkah yang telah Anda lakukan.</p>
                    <p className="text-muted-foreground text-sm">2. Dalam laporan tersebut, jelaskan fungsi dari setiap perintah konfigurasi yang digunakan dan analisis hasil pengujian konektivitas Anda.</p>
                </div>
            </div>
            <Button variant="outline"><UploadCloud className="mr-2 h-4 w-4" /> Upload Tugas</Button>
        </CardContent>
       </Card>

        <div className="flex justify-between">
            {currentSectionIndex > 0 ? (
                <Link href={`/modules/tkj/${moduleId}/${lessonId}/${sections[currentSectionIndex - 1].id}`}>
                    <Button variant="outline"><ArrowLeft className="mr-2 h-4 w-4" /> {sections[currentSectionIndex - 1].label}</Button>
                </Link>
            ) : <div />}
             {currentSectionIndex < sections.length - 1 ? (
                <Link href={`/modules/tkj/${moduleId}/${lessonId}/${sections[currentSectionIndex + 1].id}`}>
                    <Button>Lanjut ke {sections[currentSectionIndex + 1].label} <ArrowRight className="ml-2 h-4 w-4" /></Button>
                </Link>
            ) : <div />}
        </div>
    </div>
  );
}


    