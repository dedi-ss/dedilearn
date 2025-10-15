

"use client";

import { tkjModules, type Lesson, type Module } from "@/lib/data-tkj";
import { slugify } from "@/lib/utils";
import { notFound, useParams } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, FlaskConical, PlayCircle, Network, ListChecks, ArrowLeft, ArrowRight, UploadCloud, Server, Route, ShieldCheck, Layers, CheckCircle, Loader2 } from "lucide-react";
import { CodeBlock } from "@/components/code-block";
import Link from "next/link";
import { InteractiveSimulation } from "./interactive-simulation";
import { useUser, useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { addDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { collection, serverTimestamp, query, where } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { useMemo, useState } from "react";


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
            </CardContent>
        </Card>
      </div>
    ),
    simulasi: (lesson: Lesson) => <InteractiveSimulation />,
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
  'variable-length-subnet-mask-vlsm': {
    materi: (lesson: Lesson) => (
      <div className="prose prose-lg max-w-none dark:prose-invert">
        <h3>Tujuan Pembelajaran</h3>
        <p>Siswa akan mampu merancang skema pengalamatan IP yang efisien menggunakan VLSM untuk memenuhi kebutuhan jumlah host yang bervariasi di setiap segmen jaringan.</p>
        
        <h3>Video Pembelajaran</h3>
        <div className="aspect-video w-full overflow-hidden rounded-lg border">
            <iframe
              className="h-full w-full"
              src={getYoutubeEmbedUrl("https://www.youtube.com/watch?v=rU_y4h3bX1w")}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
        </div>

        <h3>Pokok Bahasan</h3>
        <p>VLSM adalah teknik lanjutan dari subnetting yang memungkinkan alokasi alamat IP secara lebih efisien dengan menggunakan subnet mask yang berbeda-beda untuk setiap subnet, sesuai dengan kebutuhan spesifik jumlah host.</p>
        <ul>
          <li><strong>Konsep Dasar VLSM:</strong> Memahami mengapa VLSM lebih efisien daripada Fixed Length Subnet Mask (FLSM).</li>
          <li><strong>Langkah-langkah Perancangan VLSM:</strong> Proses mengurutkan kebutuhan host dari yang terbesar hingga terkecil dan mengalokasikan subnet secara berurutan.</li>
          <li><strong>Studi Kasus:</strong> Menganalisis contoh kasus perancangan jaringan kantor dengan beberapa departemen yang memiliki kebutuhan jumlah host yang berbeda.</li>
        </ul>
      </div>
    ),
    praktikum: (lesson: Lesson) => (
      <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Praktikum: Implementasi VLSM</CardTitle>
                <CardDescription>Diberikan blok alamat 192.168.100.0/24. Rancang dan implementasikan pengalamatan IP menggunakan VLSM untuk kebutuhan berikut:</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <ul className="list-disc space-y-2 pl-5 text-sm">
                  <li>LAN A: 58 host</li>
                  <li>LAN B: 30 host</li>
                  <li>LAN C: 14 host</li>
                  <li>WAN Link 1: 2 host</li>
                  <li>WAN Link 2: 2 host</li>
                </ul>
               <p className="pt-2 font-semibold">Tugas:</p>
               <ol className="list-decimal space-y-2 pl-5 text-sm">
                  <li>Buat tabel perhitungan VLSM yang lengkap (Network Address, Usable Host Range, Broadcast Address, Subnet Mask).</li>
                  <li>Bangun topologinya di Cisco Packet Tracer, konfigurasikan router dan switch.</li>
                  <li>Lakukan pengujian `ping` antar LAN dan antar link WAN untuk memverifikasi konektivitas.</li>
                </ol>
            </CardContent>
        </Card>
      </div>
    ),
    simulasi: (lesson: Lesson) => (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-center">Simulasi Desain Jaringan VLSM</h2>
        <p className="text-muted-foreground text-center">Masukkan kebutuhan host untuk setiap departemen dan biarkan simulator menghasilkan skema pengalamatan VLSM yang optimal.</p>
        <Card className="max-w-2xl mx-auto">
          <CardHeader><CardTitle>Kebutuhan Jaringan</CardTitle></CardHeader>
          <CardContent className="space-y-4">
             <div className="flex items-center gap-4">
                <label htmlFor="dept-a" className="w-32">Departemen IT</label>
                <input id="dept-a" type="number" placeholder="Jumlah host" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
             </div>
             <div className="flex items-center gap-4">
                <label htmlFor="dept-b" className="w-32">Departemen HR</label>
                <input id="dept-b" type="number" placeholder="Jumlah host" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
             </div>
              <div className="flex items-center gap-4">
                <label htmlFor="dept-c" className="w-32">Departemen Keuangan</label>
                <input id="dept-c" type="number" placeholder="Jumlah host" className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
             </div>
             <Button className="w-full">Generate Skema Alamat</Button>
          </CardContent>
        </Card>
      </div>
    ),
  },
  'routing-statis-dan-dinamis': {
    materi: (lesson: Lesson) => (
      <div className="prose prose-lg max-w-none dark:prose-invert">
        <h3>Tujuan Pembelajaran</h3>
        <p>Siswa akan dapat mengkonfigurasi routing statis dan dinamis (menggunakan protokol OSPF atau EIGRP) pada perangkat router untuk menghubungkan jaringan yang berbeda.</p>
        
        <h3>Video Pembelajaran</h3>
        <div className="aspect-video w-full overflow-hidden rounded-lg border">
            <iframe
              className="h-full w-full"
              src={getYoutubeEmbedUrl("https://www.youtube.com/watch?v=3h1a3sFjE-A")}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
        </div>

        <h3>Pokok Bahasan</h3>
        <p>Routing adalah proses memilih jalur (path) untuk lalu lintas data dalam sebuah jaringan. Router membuat keputusan ini berdasarkan tabel routing. Ada dua cara utama untuk membangun tabel routing: statis dan dinamis.</p>
        <ul>
          <li><strong>Routing Statis:</strong> Administrator jaringan secara manual mengkonfigurasi setiap rute dalam tabel routing. Cocok untuk jaringan kecil dan stabil.</li>
          <li><strong>Routing Dinamis:</strong> Router saling berbagi informasi routing secara otomatis menggunakan protokol routing (seperti OSPF, EIGRP, RIP). Lebih skalabel dan dapat beradaptasi dengan perubahan topologi.</li>
          <li><strong>Protokol OSPF:</strong> Protokol link-state yang populer, bekerja dengan memetakan seluruh topologi jaringan dan menghitung jalur terpendek.</li>
        </ul>
      </div>
    ),
    praktikum: (lesson: Lesson) => (
      <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Praktikum: Konfigurasi Routing OSPF</CardTitle>
                <CardDescription>Bangun topologi dengan 3 router dan 3 LAN yang terhubung. Konfigurasikan OSPF agar semua LAN dapat saling berkomunikasi.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold">Topologi</h3>
                  <p className="text-muted-foreground">Buat topologi dengan R1, R2, R3. R1 terhubung ke LAN1, R2 ke LAN2, R3 ke LAN3. Hubungkan R1-R2 dan R2-R3.</p>
                </div>
                <div>
                    <h3 className="font-semibold">Konfigurasi OSPF di R1</h3>
                    <p className="text-muted-foreground">Masuk ke mode konfigurasi router dan aktifkan proses OSPF.</p>
                    <CodeBlock code={`R1(config)# router ospf 1
R1(config-router)# network [network_address_LAN1] [wildcard_mask] area 0
R1(config-router)# network [network_address_R1-R2] [wildcard_mask] area 0`} className="mt-2"/>
                </div>
                 <div>
                    <h3 className="font-semibold">Verifikasi</h3>
                    <p className="text-muted-foreground">Ulangi konfigurasi pada R2 dan R3. Gunakan perintah `show ip route ospf` untuk melihat rute yang dipelajari dan `ping` antar PC di LAN yang berbeda.</p>
                </div>
            </CardContent>
        </Card>
      </div>
    ),
    simulasi: (lesson: Lesson) => (
       <div className="space-y-6 text-center">
            <div className="flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Route className="h-8 w-8" />
                </div>
            </div>
            <h2 className="text-2xl font-bold">Visualisasi Aliran Paket Routing</h2>
            <p className="text-muted-foreground">Pilih routing statis atau dinamis, lalu kirim paket virtual dari PC-A ke PC-B. Amati jalur mana yang diambil oleh paket tersebut dan bagaimana router membuat keputusan.</p>
             <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed bg-secondary/50 p-4">
                <p className="text-muted-foreground">Simulasi Alur Paket (Segera Hadir)</p>
            </div>
        </div>
    ),
  },
  'konfigurasi-vlan': {
    materi: (lesson: Lesson) => (
      <div className="prose prose-lg max-w-none dark:prose-invert">
        <h3>Tujuan Pembelajaran</h3>
        <p>Siswa akan mampu merancang, mengkonfigurasi, dan memverifikasi Virtual LAN (VLAN) pada switch untuk melakukan segmentasi jaringan, serta mengkonfigurasi routing antar-VLAN.</p>
        
        <h3>Video Pembelajaran</h3>
        <div className="aspect-video w-full overflow-hidden rounded-lg border">
            <iframe
              className="h-full w-full"
              src={getYoutubeEmbedUrl("https://www.youtube.com/watch?v=JtDqs-wWPSk")}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
        </div>

        <h3>Pokok Bahasan</h3>
        <p>VLAN memungkinkan administrator untuk mengelompokkan perangkat dalam satu LAN yang sama meskipun secara fisik terhubung ke switch yang berbeda. Ini meningkatkan keamanan, efisiensi, dan fleksibilitas jaringan.</p>
        <ul>
          <li><strong>Konsep VLAN:</strong> Memecah satu broadcast domain besar menjadi beberapa broadcast domain yang lebih kecil.</li>
          <li><strong>Port Mode:</strong> Perbedaan antara port Access (anggota satu VLAN) dan port Trunk (membawa lalu lintas dari banyak VLAN).</li>
          <li><strong>Inter-VLAN Routing:</strong> Metode agar perangkat di VLAN yang berbeda dapat berkomunikasi, biasanya menggunakan router atau switch Layer 3 (Router-on-a-Stick).</li>
        </ul>
      </div>
    ),
    praktikum: (lesson: Lesson) => (
      <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Praktikum: Konfigurasi VLAN & Inter-VLAN Routing</CardTitle>
                <CardDescription>Buat dua VLAN (VLAN 10 - Guru, VLAN 20 - Siswa) pada sebuah switch dan konfigurasikan router untuk memungkinkan komunikasi antar VLAN.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <h3 className="font-semibold">Langkah 1: Buat VLAN di Switch</h3>
                    <CodeBlock code={`SW(config)# vlan 10
SW(config-vlan)# name Guru
SW(config-vlan)# exit
SW(config)# vlan 20
SW(config-vlan)# name Siswa`} className="mt-2"/>
                </div>
                <div>
                    <h3 className="font-semibold">Langkah 2: Tetapkan Port ke VLAN</h3>
                    <p className="text-muted-foreground">Asumsikan PC Guru di port Fa0/1, PC Siswa di Fa0/2.</p>
                    <CodeBlock code={`SW(config)# interface FastEthernet0/1
SW(config-if)# switchport mode access
SW(config-if)# switchport access vlan 10
SW(config)# interface FastEthernet0/2
SW(config-if)# switchport mode access
SW(config-if)# switchport access vlan 20`} className="mt-2"/>
                </div>
                 <div>
                    <h3 className="font-semibold">Langkah 3: Konfigurasi Trunk & Router-on-a-Stick</h3>
                    <p className="text-muted-foreground">Hubungkan Switch (misal, port Fa0/24) ke Router (port Gi0/0). Konfigurasikan port switch sebagai trunk dan buat sub-interface pada router.</p>
                </div>
            </CardContent>
        </Card>
      </div>
    ),
     simulasi: (lesson: Lesson) => (
       <div className="space-y-6 text-center">
            <div className="flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Layers className="h-8 w-8" />
                </div>
            </div>
            <h2 className="text-2xl font-bold">Simulator Konfigurasi VLAN</h2>
            <p className="text-muted-foreground">Drag & drop PC ke port switch, lalu konfigurasikan VLAN untuk setiap port. Kirim broadcast dan lihat bagaimana VLAN mengisolasi lalu lintas.</p>
             <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed bg-secondary/50 p-4">
                <p className="text-muted-foreground">Area Simulasi VLAN (Segera Hadir)</p>
            </div>
        </div>
    ),
  },
  'konfigurasi-dhcp-dan-dns-server': {
    materi: (lesson: Lesson) => (
      <div className="prose prose-lg max-w-none dark:prose-invert">
        <h3>Tujuan Pembelajaran</h3>
        <p>Siswa akan mampu menginstalasi, mengkonfigurasi, dan menguji layanan server fundamental seperti DHCP (untuk pengalamatan IP otomatis) dan DNS (untuk resolusi nama domain) pada sistem operasi jaringan seperti Linux Debian.</p>
        
        <h3>Video Pembelajaran</h3>
        <div className="aspect-video w-full overflow-hidden rounded-lg border">
            <iframe
              className="h-full w-full"
              src={getYoutubeEmbedUrl("https://www.youtube.com/watch?v=j_b_s3gX3AE")}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
        </div>

        <h3>Pokok Bahasan</h3>
        <p>DHCP dan DNS adalah layanan tulang punggung di hampir semua jaringan. DHCP menyederhanakan manajemen alamat IP, sementara DNS membuat internet lebih ramah pengguna dengan menerjemahkan nama domain yang mudah diingat menjadi alamat IP.</p>
        <ul>
          <li><strong>DHCP Server:</strong> Memahami proses DORA (Discover, Offer, Request, Acknowledge) dan cara mengkonfigurasi pool alamat, lease time, dan opsi lainnya.</li>
          <li><strong>DNS Server:</strong> Mempelajari hirarki DNS, tipe-tipe record (A, CNAME, MX, NS), dan cara mengkonfigurasi zona forward dan reverse lookup.</li>
          <li><strong>Instalasi di Linux:</strong> Perintah dasar untuk menginstal paket seperti `isc-dhcp-server` dan `bind9` di Debian/Ubuntu.</li>
        </ul>
      </div>
    ),
    praktikum: (lesson: Lesson) => (
      <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Praktikum: Instalasi DHCP & DNS di Debian</CardTitle>
                <CardDescription>Instal dan konfigurasikan server DHCP dan DNS pada mesin virtual Debian.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <h3 className="font-semibold">1. Konfigurasi DHCP Server</h3>
                    <p className="text-muted-foreground">Edit file `/etc/dhcp/dhcpd.conf` untuk mendefinisikan subnet dan range IP yang akan didistribusikan.</p>
                    <CodeBlock code={`subnet 192.168.1.0 netmask 255.255.255.0 {
  range 192.168.1.100 192.168.1.200;
  option routers 192.168.1.1;
  option domain-name-servers 8.8.8.8, 8.8.4.4;
}`} className="mt-2"/>
                </div>
                <div>
                    <h3 className="font-semibold">2. Konfigurasi DNS Server (BIND9)</h3>
                    <p className="text-muted-foreground">Buat file zona baru di `/etc/bind/` untuk domain Anda, misalnya `db.smkn1.sch.id`, dan definisikan record A untuk server Anda.</p>
                </div>
                 <div>
                    <h3 className="font-semibold">3. Pengujian</h3>
                    <p className="text-muted-foreground">Dari PC client, atur agar mendapatkan IP otomatis. Verifikasi bahwa client mendapatkan IP dari server DHCP. Gunakan `nslookup` atau `dig` untuk menguji resolusi DNS.</p>
                </div>
            </CardContent>
        </Card>
      </div>
    ),
     simulasi: (lesson: Lesson) => (
       <div className="space-y-6 text-center">
            <div className="flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Server className="h-8 w-8" />
                </div>
            </div>
            <h2 className="text-2xl font-bold">Simulator Proses DHCP & DNS</h2>
            <p className="text-muted-foreground">Sebuah PC baru terhubung ke jaringan. Klik 'Mulai' untuk melihat visualisasi langkah-demi-langkah dari proses DHCP DORA, diikuti dengan permintaan DNS untuk mengakses `www.google.com`.</p>
             <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed bg-secondary/50 p-4">
                <p className="text-muted-foreground">Animasi Proses Jaringan (Segera Hadir)</p>
            </div>
            <Button>Mulai Simulasi</Button>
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

  if (typeof moduleId !== 'string' || typeof lessonId !== 'string' || typeof section !== 'string' || !['materi', 'praktikum', 'simulasi'].includes(section)) {
    notFound();
  }

  const module: Module | undefined = tkjModules.find((m) => m.id === moduleId);
  const lesson: Lesson | undefined = module?.lessons.find(
    (l) => slugify(l.title) === lessonId
  );

  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const progressQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
        collection(firestore, `users/${user.uid}/progress`), 
        where("lessonId", "==", lessonId),
        where("moduleId", "==", moduleId)
    );
  }, [firestore, user, lessonId, moduleId]);

  const { data: progressData, isLoading: isLoadingProgress } = useCollection(progressQuery);

  const isCompleted = useMemo(() => {
    return progressData && progressData.length > 0 && progressData[0].completed;
  }, [progressData]);

  const handleCompleteLesson = async () => {
    if (!user || !firestore) {
      toast({
        variant: "destructive",
        title: "Anda harus login",
        description: "Silakan login untuk menyimpan progres Anda.",
      });
      return;
    }

    if (isCompleted) {
        toast({
            title: "Pelajaran Sudah Selesai",
            description: "Anda sudah pernah menandai pelajaran ini sebagai selesai.",
        });
        return;
    }

    setIsSubmitting(true);
    const progressRef = collection(firestore, `users/${user.uid}/progress`);
    const progressDoc = {
      userId: user.uid,
      moduleId,
      moduleType: 'tkj',
      lessonId,
      completed: true,
      timestamp: serverTimestamp(),
    };

    try {
        await addDocumentNonBlocking(progressRef, progressDoc);
        toast({
            title: "Pelajaran Selesai!",
            description: `Anda telah menyelesaikan "${lesson?.title}".`,
        });
    } catch(e) {
        console.error(e);
        toast({
            variant: "destructive",
            title: "Terjadi kesalahan",
            description: "Tidak dapat menyimpan progres Anda. Silakan coba lagi.",
        });
    } finally {
        setIsSubmitting(false);
    }
  };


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
          {getSectionContent(slugify(lesson.title), section as string, lesson)}
        </CardContent>
         <CardFooter className="flex-col items-stretch gap-4">
             <Button onClick={handleCompleteLesson} disabled={isLoadingProgress || isSubmitting || !!isCompleted}>
                {isLoadingProgress ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Menyimpan...</> : null}
                {isCompleted ? <><CheckCircle className="mr-2 h-4 w-4" /> Selesai</> : null}
                {!isSubmitting && !isCompleted && !isLoadingProgress ? 'Tandai Pelajaran Selesai' : ''}
            </Button>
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
        </CardFooter>
      </Card>
    </div>
  );
}

