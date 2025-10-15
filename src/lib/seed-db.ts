
"use client";

import { useFirestore } from "@/firebase";
import { writeBatch, doc, collection } from "firebase/firestore";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { UploadCloud } from "lucide-react";

// --- Static Data (to be seeded) ---

const codingModules = [
  {
    id: "cm1",
    title: "Complex Text-Based Programs",
    description: "Design more complex programs with functions and modules, enhancing structure and reusability.",
    lessons: [
      { 
        title: "Mastering Functions", 
        duration: "45 Min", 
        description: "Deep dive into function creation, parameters, and return values.",
        content: "Functions are the primary building blocks of any program. They allow you to segment code into reusable and manageable pieces. A function takes input (parameters), performs some operations, and produces an output (return value). \n\nExample in Python:\n```python\ndef add(a, b):\n  \"\"\"This function adds two numbers.\"\"\"\n  return a + b\n\nresult = add(5, 3)\nprint(result) # Output: 8\n```\n\nKey takeaways:\n- Use `def` to define a function.\n- Parameters are variables listed inside the parentheses.\n- The `return` statement exits a function, optionally passing back a value."
      },
      { 
        title: "Modular Programming", 
        duration: "60 Min", 
        description: "Learn to organize code into separate modules for better management.",
        content: "As programs grow, it's essential to organize them into separate files called modules. A module is simply a Python file with a `.py` extension. You can use the `import` statement to use functions and variables from one module in another.\n\nExample:\n\n`my_module.py`:\n```python\ndef greet(name):\n  print(f\"Hello, {name}!\")\n```\n\n`main.py`:\n```python\nimport my_module\n\nmy_module.greet(\"Alice\")\n```\n\nThis approach promotes code reuse and makes projects easier to maintain."
      },
      { 
        title: "Advanced Data Structures", 
        duration: "75 Min", 
        description: "Explore lists, dictionaries, and tuples to handle complex data.",
        content: "Python provides several built-in data structures.\n\n- **Lists**: Ordered, mutable collections. `my_list = [1, 'a', 3.14]`\n- **Tuples**: Ordered, immutable collections. `my_tuple = (1, 'a', 3.14)`\n- **Dictionaries**: Unordered collections of key-value pairs. `my_dict = {'name': 'Bob', 'age': 25}`\n\nChoosing the right data structure is crucial for writing efficient and readable code. Dictionaries are great for lookups, while lists are perfect for ordered sequences of items."
      },
    ],
  },
  {
    id: "cm2",
    title: "Real-World Problem Solving",
    description: "Create text-based programs that solve real-world problems, such as simulating object movement.",
    lessons: [
      { 
        title: "Physics in Code", 
        duration: "90 Min", 
        description: "Simulate basic physics principles like gravity and velocity.",
        content: "You can simulate real-world physics using simple mathematical formulas in your code. For example, to simulate an object falling under gravity, you can update its position in a loop.\n\n```python\ngravity = 9.8 # m/s^2\nvelocity = 0\nposition = 100 # meters\ntime_step = 0.1 # seconds\n\nwhile position > 0:\n  velocity += gravity * time_step\n  position -= velocity * time_step\n  print(f\"Position: {position:.2f}m\")\n```\n\nThis simple model demonstrates how loops and variables can be used to simulate dynamic systems."
      },
      { 
        title: "Building a Simple Game Engine", 
        duration: "120 Min", 
        description: "Construct a foundation for text-based adventure games.",
        content: "A game engine's core is the game loop. It's an infinite loop that processes user input, updates the game state, and renders the output.\n\n```python\nwhile True:\n  # 1. Get user input\n  command = input('> ')\n  \n  # 2. Update game state based on command\n  if command == 'quit':\n    break\n  # ... other logic\n  \n  # 3. Render the new state\n  print(\"You are in a dark room.\")\n```\n\nOn top of this loop, you can build systems for inventory, maps, characters, and story progression."
      },
      { 
        title: "Project: Object Movement Simulation", 
        duration: "180 Min", 
        description: "Apply your skills to build a complete simulation.",
        content: "For your project, you will build a 2D simulation of a bouncing ball inside a box. \n\n**Requirements:**\n1. The ball should have a position (x, y) and velocity (vx, vy).\n2. The simulation should run in a loop, updating the ball's position each frame.\n3. When the ball hits a wall, its velocity in the corresponding direction should be reversed.\n4. Print the ball's coordinates in each frame. \n\nThis project will test your understanding of variables, loops, and conditional logic."
      },
    ],
  },
];

const aiModules = [
  {
    id: "aim1",
    title: "AI Foundations & Prompt Engineering",
    description: "Learn to use AI effectively with precise commands and understand its societal impact.",
    lessons: [
      { 
        title: "Intro to Prompt Engineering", 
        duration: "45 Min", 
        description: "Craft effective prompts to get desired outputs from AI models.",
        content: "Prompt engineering is the art of designing inputs for AI models to produce optimal outputs. A good prompt is specific, provides context, and clearly defines the desired format.\n\n**Bad Prompt:** 'Write about dogs.'\n\n**Good Prompt:** 'Write a 100-word blog post about the benefits of owning a Golden Retriever for a family with young children. The tone should be warm and friendly.'\n\nTechniques include providing examples (few-shot prompting) and asking the model to think step-by-step."
      },
      { 
        title: "AI and the Future of Work", 
        duration: "60 Min", 
        description: "Understand how AI is changing industries and career paths.",
        content: "AI is not just about replacing jobs; it's about transforming them. Many roles will evolve to incorporate AI tools for higher efficiency and creativity. For example, a graphic designer might use AI to generate initial concepts, or a programmer might use an AI assistant to write boilerplate code.\n\nNew job roles are also emerging, such as AI ethicists, prompt engineers, and AI trainers. The key to staying relevant is continuous learning and adapting to these new technologies."
      },
    ],
  },
  {
    id: "aim2",
    title: "Critical Evaluation of AI",
    description: "Explore key ethical and technical challenges in AI, including transparency, explainability, and sustainability.",
    lessons: [
      { 
        title: "The Black Box Problem: Transparency in AI", 
        duration: "75 Min", 
        description: "Discuss why understanding AI decisions is crucial.",
        content: "Many advanced AI models, especially deep learning networks, are considered 'black boxes.' We know they work, but we don't fully understand how they arrive at a specific decision. This lack of transparency is problematic in high-stakes fields like medicine and finance. If an AI denies a loan application, the applicant has a right to know why. This is a major area of ongoing research."
      },
      { 
        title: "Explainable AI (XAI)", 
        duration: "90 Min", description: "Learn about techniques to make AI models more interpretable.",
        content: "Explainable AI (XAI) is a set of tools and frameworks that aim to make AI models less of a black box. Techniques like LIME (Local Interpretable Model-agnostic Explanations) and SHAP (SHapley Additive exPlanations) help us understand which features a model considered most important for a particular prediction. For example, XAI could highlight the specific pixels in an image that led an AI to classify it as a 'cat'."
      },
      { 
        title: "Green AI: Sustainability in AI", 
        duration: "60 Min", 
        description: "Evaluate the environmental impact of training large AI models.",
        content: "Training large AI models, like GPT-4, requires immense computational power, which consumes a significant amount of electricity and contributes to carbon emissions. The field of 'Green AI' focuses on developing more energy-efficient models and training techniques. This includes creating smaller, more specialized models and optimizing hardware for AI workloads. As AI becomes more widespread, its environmental footprint is a critical ethical consideration."
      },
    ],
  },
];

const tkjModules = [
  {
    id: "tkj1",
    title: "Perencanaan & Pengalamatan Jaringan",
    description: "Mampu merencanakan topologi dan arsitektur jaringan, serta melakukan pengalamatan jaringan (Subnetting, CIDR, VLSM).",
    lessons: [
      { title: "Topologi dan Arsitektur Jaringan", duration: "60 Min", description: "Mempelajari berbagai jenis topologi dan arsitektur jaringan modern.", content_materi: { tujuan: 'Setelah menyelesaikan modul ini, siswa diharapkan dapat membandingkan berbagai jenis topologi jaringan (Bus, Star, Ring, Mesh, Tree) dan menjelaskan kelebihan serta kekurangannya. Siswa juga akan memahami model referensi OSI dan TCP/IP sebagai dasar arsitektur jaringan.', videoUrl: 'https://www.youtube.com/watch?v=LANW3m7T-4k', pokokBahasan: 'Arsitektur dan topologi jaringan adalah fondasi dari semua komunikasi digital. Memahami bagaimana perangkat terhubung dan berkomunikasi satu sama lain adalah langkah pertama untuk menjadi seorang ahli jaringan. Topologi fisik mendefinisikan tata letak kabel dan perangkat keras, sementara topologi logis mendefinisikan bagaimana data bergerak melalui jaringan.', bahasanList: ['Topologi Star: Semua perangkat terhubung ke sebuah hub atau switch pusat. Mudah untuk menambah atau menghapus perangkat, dan kegagalan satu perangkat tidak mempengaruhi yang lain.', 'Topologi Bus: Semua perangkat terhubung ke satu kabel utama (backbone). Implementasinya murah, tetapi jika kabel utama rusak, seluruh jaringan akan mati.', 'Model OSI: Sebuah model konseptual dengan 7 lapisan yang menstandarkan fungsi komunikasi jaringan, mulai dari lapisan fisik hingga aplikasi.'] }, content_praktikum: { title: 'Praktikum: Desain Topologi Jaringan', description: 'Gunakan software simulasi (misalnya Cisco Packet Tracer) untuk mendesain dua topologi jaringan yang berbeda untuk sebuah kantor kecil.', steps: [ { title: 'Langkah 1: Desain Topologi Star', description: 'Buat topologi Star dengan 1 Switch, 4 PC, dan 1 Server. Hubungkan semua perangkat ke Switch menggunakan kabel Straight-Through.' }, { title: 'Langkah 2: Konfigurasi IP Address', description: 'Berikan alamat IP statis pada setiap PC dan Server dalam jaringan 192.168.1.0/24. Contoh untuk PC-1:', code: 'IP Address: 192.168.1.1\nSubnet Mask: 255.255.255.0\nDefault Gateway: 192.168.1.254' }, { title: 'Langkah 3: Pengujian Konektivitas', description: 'Lakukan perintah `ping` dari satu PC ke PC lainnya dan ke Server untuk memastikan semua perangkat dapat berkomunikasi.' } ] }, content_simulasi: { type: 'interactive-topology' } },
      { title: "Subnetting dan CIDR", duration: "90 Min", description: "Praktik perhitungan subnetting dan Classless Inter-Domain Routing.", content_materi: { tujuan: 'Siswa akan mampu menghitung subnet mask, network address, broadcast address, dan jumlah host yang valid untuk sebuah jaringan IP menggunakan metode Subnetting dan CIDR.', videoUrl: 'https://www.youtube.com/watch?v=s_Ntt6eTn9s', pokokBahasan: 'Subnetting adalah proses memecah sebuah jaringan IP yang besar menjadi beberapa sub-jaringan (subnet) yang lebih kecil. Ini penting untuk efisiensi dan keamanan jaringan.', bahasanList: ['Biner dan Notasi Desimal Bertitik: Memahami konversi antara bilangan biner dan desimal adalah kunci untuk subnetting.', "CIDR (Classless Inter-Domain Routing): Notasi yang lebih fleksibel (misal, /24) yang menggantikan sistem kelas A, B, C. Angka setelah '\/' menunjukkan jumlah bit yang digunakan untuk network prefix.", 'Perhitungan Subnet: Belajar formula untuk menentukan jumlah subnet dan jumlah host per subnet berdasarkan subnet mask yang dipilih.'] }, content_praktikum: { title: 'Praktikum: Perhitungan Subnetting', description: 'Lengkapi tabel subnetting untuk alamat jaringan 192.168.10.0/26.', steps: [ { title: 'Diberikan Jaringan', description: 'Untuk jaringan 192.168.10.0/26, hitunglah: Subnet Mask, Jumlah Subnet, Jumlah Host per Subnet, Network Address dan Broadcast Address untuk 2 subnet pertama.' }, { title: 'Implementasi', description: 'Gunakan Cisco Packet Tracer untuk mengimplementasikan salah satu subnet dan uji konektivitas antar host.' } ] }, content_simulasi: { type: 'subnet-calculator' } },
      { title: "Variable Length Subnet Mask (VLSM)", duration: "75 Min", description: "Mengimplementasikan VLSM untuk efisiensi alamat IP.", content_materi: { tujuan: 'Siswa akan mampu merancang skema pengalamatan IP yang efisien menggunakan VLSM untuk memenuhi kebutuhan jumlah host yang bervariasi di setiap segmen jaringan.', videoUrl: 'https://www.youtube.com/watch?v=rU_y4h3bX1w', pokokBahasan: 'VLSM adalah teknik lanjutan dari subnetting yang memungkinkan alokasi alamat IP secara lebih efisien dengan menggunakan subnet mask yang berbeda-beda untuk setiap subnet, sesuai dengan kebutuhan spesifik jumlah host.', bahasanList: ['Konsep Dasar VLSM: Memahami mengapa VLSM lebih efisien daripada Fixed Length Subnet Mask (FLSM).', 'Langkah-langkah Perancangan VLSM: Proses mengurutkan kebutuhan host dari yang terbesar hingga terkecil dan mengalokasikan subnet secara berurutan.', 'Studi Kasus: Menganalisis contoh kasus perancangan jaringan kantor dengan beberapa departemen yang memiliki kebutuhan jumlah host yang berbeda.'] }, content_praktikum: { title: 'Praktikum: Implementasi VLSM', description: 'Diberikan blok alamat 192.168.100.0/24. Rancang dan implementasikan pengalamatan IP menggunakan VLSM untuk kebutuhan: LAN A: 58 host, LAN B: 30 host, LAN C: 14 host, WAN Link 1: 2 host, WAN Link 2: 2 host.', steps: [ { title: 'Tugas', description: '1. Buat tabel perhitungan VLSM yang lengkap. 2. Bangun topologinya di Cisco Packet Tracer. 3. Lakukan pengujian `ping` antar LAN dan antar link WAN.' } ] }, content_simulasi: { type: 'vlsm-designer' } },
    ],
  },
  {
    id: "tkj4",
    title: "Pemasangan & Konfigurasi Perangkat",
    description: "Mampu memasang, mengkonfigurasi, dan menguji perangkat jaringan (VLAN, Routing, NAT).",
    lessons: [
      { title: "Routing Statis dan Dinamis", duration: "120 Min", description: "Mengkonfigurasi routing statis atau dinamis pada router.", content_materi: { tujuan: 'Siswa akan dapat mengkonfigurasi routing statis dan dinamis (menggunakan protokol OSPF atau EIGRP) pada perangkat router untuk menghubungkan jaringan yang berbeda.', videoUrl: 'https://www.youtube.com/watch?v=3h1a3sFjE-A', pokokBahasan: 'Routing adalah proses memilih jalur (path) untuk lalu lintas data dalam sebuah jaringan. Router membuat keputusan ini berdasarkan tabel routing. Ada dua cara utama untuk membangun tabel routing: statis dan dinamis.', bahasanList: ['Routing Statis: Administrator jaringan secara manual mengkonfigurasi setiap rute dalam tabel routing. Cocok untuk jaringan kecil dan stabil.', 'Routing Dinamis: Router saling berbagi informasi routing secara otomatis menggunakan protokol routing (seperti OSPF, EIGRP, RIP). Lebih skalabel dan dapat beradaptasi dengan perubahan topologi.', 'Protokol OSPF: Protokol link-state yang populer, bekerja dengan memetakan seluruh topologi jaringan dan menghitung jalur terpendek.'] }, content_praktikum: { title: 'Praktikum: Konfigurasi Routing OSPF', description: 'Bangun topologi dengan 3 router dan 3 LAN yang terhubung. Konfigurasikan OSPF agar semua LAN dapat saling berkomunikasi.', steps: [ { title: 'Topologi', description: 'Buat topologi dengan R1, R2, R3. R1 terhubung ke LAN1, R2 ke LAN2, R3 ke LAN3. Hubungkan R1-R2 dan R2-R3.' }, { title: 'Konfigurasi OSPF di R1', description: 'Masuk ke mode konfigurasi router dan aktifkan proses OSPF.', code: 'R1(config)# router ospf 1\nR1(config-router)# network [network_address_LAN1] [wildcard_mask] area 0\nR1(config-router)# network [network_address_R1-R2] [wildcard_mask] area 0' }, { title: 'Verifikasi', description: 'Ulangi konfigurasi pada R2 dan R3. Gunakan `show ip route ospf` untuk melihat rute yang dipelajari dan `ping` antar PC di LAN yang berbeda.' } ] }, content_simulasi: { type: 'flow-visualizer' } },
      { title: "Konfigurasi VLAN", duration: "90 Min", description: "Memasang dan mengkonfigurasi Virtual LAN untuk segmentasi jaringan.", content_materi: { tujuan: 'Siswa akan mampu merancang, mengkonfigurasi, dan memverifikasi Virtual LAN (VLAN) pada switch untuk melakukan segmentasi jaringan, serta mengkonfigurasi routing antar-VLAN.', videoUrl: 'https://www.youtube.com/watch?v=JtDqs-wWPSk', pokokBahasan: 'VLAN memungkinkan administrator untuk mengelompokkan perangkat dalam satu LAN yang sama meskipun secara fisik terhubung ke switch yang berbeda. Ini meningkatkan keamanan, efisiensi, dan fleksibilitas jaringan.', bahasanList: ['Konsep VLAN: Memecah satu broadcast domain besar menjadi beberapa broadcast domain yang lebih kecil.', 'Port Mode: Perbedaan antara port Access (anggota satu VLAN) dan port Trunk (membawa lalu lintas dari banyak VLAN).', 'Inter-VLAN Routing: Metode agar perangkat di VLAN yang berbeda dapat berkomunikasi, biasanya menggunakan router atau switch Layer 3 (Router-on-a-Stick).'] }, content_praktikum: { title: 'Praktikum: Konfigurasi VLAN & Inter-VLAN Routing', description: 'Buat dua VLAN (VLAN 10 - Guru, VLAN 20 - Siswa) pada sebuah switch dan konfigurasikan router untuk memungkinkan komunikasi antar VLAN.', steps: [ { title: 'Langkah 1: Buat VLAN di Switch', description: 'Gunakan perintah `vlan [id]` dan `name [nama_vlan]`', code: 'SW(config)# vlan 10\nSW(config-vlan)# name Guru\nSW(config-vlan)# exit\nSW(config)# vlan 20\nSW(config-vlan)# name Siswa' }, { title: 'Langkah 2: Tetapkan Port ke VLAN', description: 'Asumsikan PC Guru di port Fa0/1, PC Siswa di Fa0/2.', code: 'SW(config)# interface FastEthernet0/1\nSW(config-if)# switchport mode access\nSW(config-if)# switchport access vlan 10\nSW(config)# interface FastEthernet0/2\nSW(config-if)# switchport mode access\nSW(config-if)# switchport access vlan 20' }, { title: 'Langkah 3: Konfigurasi Trunk & Router-on-a-Stick', description: 'Hubungkan Switch (misal, port Fa0/24) ke Router (port Gi0/0). Konfigurasikan port switch sebagai trunk dan buat sub-interface pada router.' } ] }, content_simulasi: { type: 'vlan-config' } },
    ],
  },
  {
    id: "tkj5",
    title: "Administrasi Sistem Jaringan",
    description: "Mampu menginstalasi sistem operasi jaringan, mengkonfigurasi, dan menguji layanan server (DHCP, DNS, FTP, Web, Mail Server, dll.).",
    lessons: [
      { title: "Konfigurasi DHCP dan DNS Server", duration: "120 Min", description: "Menginstalasi dan mengkonfigurasi layanan DHCP dan DNS.", content_materi: { tujuan: 'Siswa akan mampu menginstalasi, mengkonfigurasi, dan menguji layanan server fundamental seperti DHCP (untuk pengalamatan IP otomatis) dan DNS (untuk resolusi nama domain) pada sistem operasi jaringan seperti Linux Debian.', videoUrl: 'https://www.youtube.com/watch?v=j_b_s3gX3AE', pokokBahasan: 'DHCP dan DNS adalah layanan tulang punggung di hampir semua jaringan. DHCP menyederhanakan manajemen alamat IP, sementara DNS membuat internet lebih ramah pengguna dengan menerjemahkan nama domain yang mudah diingat menjadi alamat IP.', bahasanList: ['DHCP Server: Memahami proses DORA (Discover, Offer, Request, Acknowledge) dan cara mengkonfigurasi pool alamat, lease time, dan opsi lainnya.', 'DNS Server: Mempelajari hirarki DNS, tipe-tipe record (A, CNAME, MX, NS), dan cara mengkonfigurasi zona forward dan reverse lookup.', 'Instalasi di Linux: Perintah dasar untuk menginstal paket seperti `isc-dhcp-server` dan `bind9` di Debian/Ubuntu.'] }, content_praktikum: { title: 'Praktikum: Instalasi DHCP & DNS di Debian', description: 'Instal dan konfigurasikan server DHCP dan DNS pada mesin virtual Debian.', steps: [ { title: '1. Konfigurasi DHCP Server', description: 'Edit file `/etc/dhcp/dhcpd.conf` untuk mendefinisikan subnet dan range IP.', code: 'subnet 192.168.1.0 netmask 255.255.255.0 {\n  range 192.168.1.100 192.168.1.200;\n  option routers 192.168.1.1;\n  option domain-name-servers 8.8.8.8, 8.8.4.4;\n}' }, { title: '2. Konfigurasi DNS Server (BIND9)', description: 'Buat file zona baru di `/etc/bind/` untuk domain Anda, misalnya `db.smkn1.sch.id`, dan definisikan record A untuk server Anda.' }, { title: '3. Pengujian', description: 'Dari PC client, atur agar mendapatkan IP otomatis. Verifikasi bahwa client mendapatkan IP dari server DHCP. Gunakan `nslookup` atau `dig` untuk menguji resolusi DNS.' } ] }, content_simulasi: { type: 'dhcp-dns-process' } },
    ],
  },
];

export async function seedDatabase(db: any) {
    const batch = writeBatch(db);

    codingModules.forEach(module => {
        const docRef = doc(db, "coding_modules", module.id);
        batch.set(docRef, module);
    });

    aiModules.forEach(module => {
        const docRef = doc(db, "ai_modules", module.id);
        batch.set(docRef, module);
    });

    tkjModules.forEach(module => {
        const docRef = doc(db, "tkj_modules", module.id);
        batch.set(docRef, module);
    });

    await batch.commit();
}


export function SeedDatabaseButton() {
    const firestore = useFirestore();
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);

    const handleSeed = async () => {
        if (!firestore) {
            toast({ variant: "destructive", title: "Firestore not available" });
            return;
        }
        setIsLoading(true);
        try {
            await seedDatabase(firestore);
            toast({ title: "Database Seeded!", description: "All module content has been uploaded to Firestore." });
        } catch (error: any) {
            console.error("Error seeding database:", error);
            toast({ variant: "destructive", title: "Seeding Failed", description: error.message });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Button 
            onClick={handleSeed} 
            disabled={isLoading}
            className="fixed bottom-4 right-4 z-50"
            variant="destructive"
            size="sm"
        >
            {isLoading ? "Seeding..." : <><UploadCloud className="mr-2 h-4 w-4" /> Seed Database</>}
        </Button>
    );
}
