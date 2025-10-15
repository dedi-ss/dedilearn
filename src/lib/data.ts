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

export const codingModules: Module[] = [
  {
    id: "cm1",
    title: "Complex Text-Based Programs",
    description: "Design more complex programs with functions and modules, enhancing structure and reusability.",
    lessons: [
      { title: "Mastering Functions", duration: "45 Min", description: "Deep dive into function creation, parameters, and return values." },
      { title: "Modular Programming", duration: "60 Min", description: "Learn to organize code into separate modules for better management." },
      { title: "Advanced Data Structures", duration: "75 Min", description: "Explore lists, dictionaries, and tuples to handle complex data." },
    ],
  },
  {
    id: "cm2",
    title: "Real-World Problem Solving",
    description: "Create text-based programs that solve real-world problems, such as simulating object movement.",
    lessons: [
      { title: "Physics in Code", duration: "90 Min", description: "Simulate basic physics principles like gravity and velocity." },
      { title: "Building a Simple Game Engine", duration: "120 Min", description: "Construct a foundation for text-based adventure games." },
      { title: "Project: Object Movement Simulation", duration: "180 Min", description: "Apply your skills to build a complete simulation." },
    ],
  },
  {
    id: "cm3",
    title: "Complex Digital Products",
    description: "Go beyond simple scripts to build more comprehensive and interactive digital products.",
    lessons: [
      { title: "User Input and Validation", duration: "60 Min", description: "Create robust programs that can handle various user inputs." },
      { title: "File I/O Operations", duration: "75 Min", description: "Learn to save and load data from files to create persistent applications." },
      { title: "Final Project: Interactive Application", duration: "240 Min", description: "Build a complete digital product from scratch." },
    ],
  },
];

export const aiModules: Module[] = [
  {
    id: "aim1",
    title: "AI Foundations & Prompt Engineering",
    description: "Learn to use AI effectively with precise commands and understand its societal impact.",
    lessons: [
      { title: "Intro to Prompt Engineering", duration: "45 Min", description: "Craft effective prompts to get desired outputs from AI models." },
      { title: "AI and the Future of Work", duration: "60 Min", description: "Understand how AI is changing industries and career paths." },
    ],
  },
  {
    id: "aim2",
    title: "Critical Evaluation of AI",
    description: "Explore key ethical and technical challenges in AI, including transparency, explainability, and sustainability.",
    lessons: [
      { title: "The Black Box Problem: Transparency in AI", duration: "75 Min", description: "Discuss why understanding AI decisions is crucial." },
      { title: "Explainable AI (XAI)", duration: "90 Min", description: "Learn about techniques to make AI models more interpretable." },
      { title: "Green AI: Sustainability in AI", duration: "60 Min", description: "Evaluate the environmental impact of training large AI models." },
    ],
  },
  {
    id: "aim3",
    title: "Building with AI",
    description: "Get hands-on experience building a simple AI model and integrating existing AI APIs into applications.",
    lessons: [
      { title: "Build a Simple AI Model", duration: "120 Min", description: "Use a simple framework to train your first classification model." },
      { title: "Using AI APIs", duration: "90 Min", description: "Integrate a pre-trained AI model into a web application." },
      { title: "Final Project: AI-Powered App", duration: "240 Min", description: "Create an application that leverages a powerful AI API." },
    ],
  },
];

export const progressData = {
  coding: [
    { module: "Complex Programs", completed: 80, current: true },
    { module: "Real-World Problems", completed: 45, current: false },
    { module: "Digital Products", completed: 10, current: false },
  ],
  ai: [
    { module: "Foundations", completed: 95, current: true },
    { module: "Critical Evaluation", completed: 60, current: false },
    { module: "Building with AI", completed: 25, current: false },
  ],
};

export const chartData = [
    { date: "Jan", "Coding": 20, "AI": 30 },
    { date: "Feb", "Coding": 35, "AI": 45 },
    { date: "Mar", "Coding": 50, "AI": 55 },
    { date: "Apr", "Coding": 60, "AI": 70 },
    { date: "May", "Coding": 75, "AI": 80 },
    { date: "Jun", "Coding": 80, "AI": 95 },
]

export const completionOverviewData = [
    { name: 'Coding', value: 3, fill: 'var(--color-Coding)' },
    { name: 'AI', value: 2, fill: 'var(--color-AI)' },
    { name: 'TKJ', value: 1, fill: 'var(--color-TKJ)' },
];


export type CommunityPost = {
  id: string;
  author: string;
  avatar: string;
  title: string;
  timestamp: string;
  replies: number;
  content: string;
};

export const communityPosts: CommunityPost[] = [
  {
    id: "post1",
    author: "Alex",
    avatar: "https://picsum.photos/seed/301/40/40",
    title: "Mengalami kesulitan dengan scope fungsi Python",
    timestamp: "2 jam yang lalu",
    replies: 5,
    content: "Saya mencoba mengubah variabel global dari dalam sebuah fungsi, tetapi tidak berfungsi seperti yang diharapkan. Adakah yang bisa menjelaskan alasannya dan menyarankan solusi? Ini potongan kode saya..."
  },
  {
    id: "post2",
    author: "Brenda",
    avatar: "https://picsum.photos/seed/302/40/40",
    title: "Apa saja aplikasi keren dari Explainable AI (XAI)?",
    timestamp: "5 jam yang lalu",
    replies: 12,
    content: "Kami baru saja membahas XAI di modul AI, dan saya terpesona dengan konsepnya. Apa saja contoh nyata di mana XAI membuat perbedaan? Terutama di bidang seperti kesehatan atau keuangan."
  },
  {
    id: "post3",
    author: "Charlie",
    avatar: "https://picsum.photos/seed/303/40/40",
    title: "Ide Proyek: Game petualangan berbasis teks dengan sentuhan unik",
    timestamp: "1 hari yang lalu",
    replies: 8,
    content: "Saya memulai proyek akhir 'Pemecahan Masalah Dunia Nyata' dan berpikir untuk membuat game petualangan berbasis teks. Saya ingin menambahkan fitur unik tetapi kehabisan ide. Ada yang mau bertukar pikiran?"
  },
    {
    id: "post4",
    author: "Dana",
    avatar: "https://picsum.photos/seed/304/40/40",
    title: "Bagaimana cara menangani batas tarif API di aplikasi bertenaga AI saya?",
    timestamp: "2 hari yang lalu",
    replies: 3,
    content: "Untuk proyek AI terakhir, saya menggunakan API eksternal, tetapi saya terus mencapai batas tarif saat pengujian. Apa saja praktik terbaik untuk menanganinya? Caching? Strategi backoff?"
  }
];

export const studentData = [
  { id: 1, name: 'Adi Saputra', score: 85, status: 'Selesai' },
  { id: 2, name: 'Budi Santoso', score: 92, status: 'Selesai' },
  { id: 3, name: 'Cici Paramida', score: 78, status: 'Selesai' },
  { id: 4, name: 'Dedi Kurniawan', score: null, status: 'Belum Selesai' },
  { id: 5, name: 'Eka Lestari', score: 88, status: 'Selesai' },
  { id: 6, name: 'Fitriani', score: 95, status: 'Selesai' },
  { id: 7, name: 'Gilang Ramadhan', score: null, status: 'Belum Selesai' },
  { id: 8, name: 'Heru Wibowo', score: 81, status: 'Selesai' },
  { id: 9, 'name': 'Indah Permata', score: 76, status: 'Selesai' },
  { id: 10, name: 'Joko Susilo', score: 90, status: 'Selesai' },
];
