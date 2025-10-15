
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
    ],
  },
  {
    id: "tkj4",
    title: "Pemasangan & Konfigurasi Perangkat",
    description: "Mampu memasang, mengkonfigurasi, dan menguji perangkat jaringan (VLAN, Routing, NAT).",
    lessons: [
      { title: "Routing Statis dan Dinamis", duration: "120 Min", description: "Mengkonfigurasi routing statis atau dinamis pada router." },
      { title: "Konfigurasi VLAN", duration: "90 Min", description: "Memasang dan mengkonfigurasi Virtual LAN untuk segmentasi jaringan." },
    ],
  },
  {
    id: "tkj5",
    title: "Administrasi Sistem Jaringan",
    description: "Mampu menginstalasi sistem operasi jaringan, mengkonfigurasi, dan menguji layanan server (DHCP, DNS, FTP, Web, Mail Server, dll.).",
    lessons: [
      { title: "Konfigurasi DHCP dan DNS Server", duration: "120 Min", description: "Menginstalasi dan mengkonfigurasi layanan DHCP dan DNS." },
    ],
  },
];
