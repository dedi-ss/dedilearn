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
];


export const communityPosts = [
  {
    id: "post1",
    author: "Alex",
    avatar: "https://picsum.photos/seed/301/40/40",
    title: "Having trouble with Python function scope",
    timestamp: "2 hours ago",
    replies: 5,
    content: "I'm trying to modify a global variable from within a function, but it's not working as expected. Can anyone explain why and suggest a solution? Here's my code snippet..."
  },
  {
    id: "post2",
    author: "Brenda",
    avatar: "https://picsum.photos/seed/302/40/40",
    title: "What are some cool applications of Explainable AI (XAI)?",
    timestamp: "5 hours ago",
    replies: 12,
    content: "We just covered XAI in the AI module, and I'm fascinated by the concept. What are some real-world examples where XAI is making a difference? Especially in fields like healthcare or finance."
  },
  {
    id: "post3",
    author: "Charlie",
    avatar: "https://picsum.photos/seed/303/40/40",
    title: "Project Idea: Text-based adventure game with a twist",
    timestamp: "1 day ago",
    replies: 8,
    content: "I'm starting the 'Real-World Problem Solving' final project and thinking of creating a text-based adventure game. I want to add a unique feature but I'm stuck for ideas. Anyone want to brainstorm?"
  },
    {
    id: "post4",
    author: "Dana",
    avatar: "https://picsum.photos/seed/304/40/40",
    title: "How to handle API rate limits in my AI-powered app?",
    timestamp: "2 days ago",
    replies: 3,
    content: "For the final AI project, I'm using an external API, but I keep hitting the rate limit during testing. What are some best practices for handling this? Caching? Backoff strategies?"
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
  { id: 9, name: 'Indah Permata', score: 76, status: 'Selesai' },
  { id: 10, name: 'Joko Susilo', score: 90, status: 'Selesai' },
];
