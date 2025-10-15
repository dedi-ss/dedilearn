
export type Lesson = {
  title: string;
  duration: string;
  description: string;
};

export type Module = {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
};

export const tkjModules: Module[] = [
  {
    id: "tkj1",
    title: "Perencanaan & Pengalamatan Jaringan",
    description: "Mampu merencanakan topologi dan arsitektur jaringan, serta melakukan pengalamatan jaringan (Subnetting, CIDR, VLSM).",
    lessons: [
      { title: "Topologi dan Arsitektur Jaringan", duration: "60 Min", description: "Mempelajari berbagai jenis topologi dan arsitektur jaringan modern." },
      { title: "Subnetting dan CIDR", duration: "90 Min", description: "Praktik perhitungan subnetting dan Classless Inter-Domain Routing." },
      { title: "Variable Length Subnet Mask (VLSM)", duration: "75 Min", description: "Mengimplementasikan VLSM untuk efisiensi alamat IP." },
      { title: "Pengalamatan Statis & Dinamis", duration: "60 Min", description: "Konfigurasi dan penerapan pengalamatan statis dan dinamis pada router." },
    ],
  },
  {
    id: "tkj2",
    title: "Teknologi Jaringan Kabel & Nirkabel",
    description: "Mampu menginstalasi, merawat, dan memperbaiki jaringan kabel (twisted pair, fiber optic) dan nirkabel.",
    lessons: [
      { title: "Instalasi Jaringan Kabel", duration: "90 Min", description: "Teknik pemasangan dan pengujian kabel twisted pair dan fiber optic." },
      { title: "Perawatan Jaringan Fisik", duration: "60 Min", description: "Prosedur standar untuk merawat dan troubleshooting jaringan kabel." },
      { title: "Konfigurasi Wireless LAN (WLAN)", duration: "120 Min", description: "Mengkonfigurasi dan menguji koneksi jaringan nirkabel." },
    ],
  },
  {
    id: "tkj3",
    title: "Keamanan Jaringan",
    description: "Mampu menerapkan keamanan jaringan, termasuk pemahaman tentang ancaman, serangan, dan konfigurasi firewall.",
    lessons: [
      { title: "Ancaman dan Serangan Jaringan", duration: "60 Min", description: "Memahami berbagai jenis ancaman dan serangan siber pada jaringan." },
      { title: "Konfigurasi Firewall", duration: "90 Min", description: "Implementasi sistem keamanan dasar menggunakan firewall pada server." },
      { title: "Keamanan Tingkat Lanjut", duration: "75 Min", description: "Mempelajari konsep VPN, IDS/IPS, dan praktik keamanan lainnya." },
    ],
  },
    {
    id: "tkj4",
    title: "Pemasangan & Konfigurasi Perangkat",
    description: "Mampu memasang, mengkonfigurasi, dan menguji perangkat jaringan (VLAN, Routing, NAT).",
    lessons: [
      { title: "Konfigurasi VLAN", duration: "90 Min", description: "Memasang dan mengkonfigurasi Virtual LAN untuk segmentasi jaringan." },
      { title: "Routing Statis dan Dinamis", duration: "120 Min", description: "Mengkonfigurasi routing statis atau dinamis pada router." },
      { title: "Network Address Translation (NAT)", duration: "60 Min", description: "Implementasi dan pengujian NAT pada perangkat jaringan." },
    ],
  },
  {
    id: "tkj5",
    title: "Administrasi Sistem Jaringan",
    description: "Mampu menginstalasi sistem operasi jaringan, mengkonfigurasi, dan menguji layanan server (DHCP, DNS, FTP, Web, Mail Server, dll.).",
    lessons: [
      { title: "Instalasi Sistem Operasi Jaringan", duration: "90 Min", description: "Proses instalasi dan konfigurasi awal sistem operasi server." },
      { title: "Konfigurasi DHCP & DNS Server", duration: "120 Min", description: "Menginstalasi dan mengkonfigurasi layanan DHCP dan DNS." },
      { title: "Konfigurasi Web & FTP Server", duration: "120 Min", description: "Menginstalasi dan mengkonfigurasi layanan Web Server dan FTP Server." },
    ],
  },
];
