export type Lesson = {
  title: string;
  duration: string;
  description: string;
  content: string;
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

export const aiModules: Module[] = [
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
        duration: "90 Min", 
        description: "Learn about techniques to make AI models more interpretable.",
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

export const chartData = [
    { date: "Jan", "Coding": 20, "AI": 30, "TKJ": 10 },
    { date: "Feb", "Coding": 35, "AI": 45, "TKJ": 25 },
    { date: "Mar", "Coding": 50, "AI": 55, "TKJ": 40 },
    { date: "Apr", "Coding": 60, "AI": 70, "TKJ": 50 },
    { date: "May", "Coding": 75, "AI": 80, "TKJ": 70 },
    { date: "Jun", "Coding": 80, "AI": 95, "TKJ": 85 },
];
