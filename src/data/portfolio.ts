import { Project, Skill, Experience } from '../types';

export const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Dashboard",
    description: "A comprehensive admin dashboard for managing e-commerce operations with real-time analytics, inventory management, and order processing.",
    technologies: ["React", "TypeScript", "Node.js", "MongoDB", "Chart.js"],
    category: "Full Stack",
    imageUrl: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800",
    liveUrl: "https://demo.example.com",
    githubUrl: "https://github.com/example/ecommerce-dashboard",
    featured: true
  },
  {
    id: 2,
    title: "AI-Powered Task Manager",
    description: "Smart task management application with AI-driven priority suggestions and automated scheduling.",
    technologies: ["React", "Python", "FastAPI", "OpenAI API", "PostgreSQL"],
    category: "AI/ML",
    imageUrl: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800",
    liveUrl: "https://taskmanager.example.com",
    githubUrl: "https://github.com/example/ai-task-manager",
    featured: true
  },
  {
    id: 3,
    title: "Real-Time Chat Application",
    description: "Multi-room chat application with real-time messaging, file sharing, and video calls.",
    technologies: ["React", "Socket.io", "Express", "WebRTC", "Redis"],
    category: "Full Stack",
    imageUrl: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
    liveUrl: "https://chat.example.com",
    githubUrl: "https://github.com/example/realtime-chat",
    featured: false
  },
  {
    id: 4,
    title: "Mobile Fitness Tracker",
    description: "Cross-platform mobile app for tracking workouts, nutrition, and fitness goals with social features.",
    technologies: ["React Native", "Expo", "Firebase", "Redux", "Stripe"],
    category: "Mobile",
    imageUrl: "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=800",
    liveUrl: "https://fitness.example.com",
    githubUrl: "https://github.com/example/fitness-tracker",
    featured: true
  },
  {
    id: 5,
    title: "Blockchain Voting System",
    description: "Secure and transparent voting system built on blockchain technology with smart contracts.",
    technologies: ["Solidity", "Web3.js", "React", "Ethereum", "IPFS"],
    category: "Blockchain",
    imageUrl: "https://images.pexels.com/photos/1550337/pexels-photo-1550337.jpeg?auto=compress&cs=tinysrgb&w=800",
    githubUrl: "https://github.com/example/blockchain-voting",
    liveUrl: "https://voting.example.com",
    featured: false
  },
  {
    id: 6,
    title: "Data Visualization Platform",
    description: "Interactive data visualization platform for creating custom charts and dashboards from various data sources.",
    technologies: ["D3.js", "React", "Python", "Pandas", "AWS"],
    category: "Data Science",
    imageUrl: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800",
    liveUrl: "https://dataviz.example.com",
    githubUrl: "https://github.com/example/data-viz-platform",
    featured: false
  }
];

export const skills: Skill[] = [
  { name: "React", level: 95, category: "Frontend", icon: "⚛️" },
  { name: "TypeScript", level: 90, category: "Frontend", icon: "📘" },
  { name: "JavaScript", level: 98, category: "Frontend", icon: "📜" },
  { name: "Node.js", level: 88, category: "Backend", icon: "🟢" },
  { name: "Python", level: 85, category: "Backend", icon: "🐍" },
  { name: "PostgreSQL", level: 82, category: "Database", icon: "🐘" },
  { name: "MongoDB", level: 80, category: "Database", icon: "🍃" },
  { name: "AWS", level: 75, category: "Cloud", icon: "☁️" },
  { name: "Docker", level: 78, category: "DevOps", icon: "🐳" },
  { name: "GraphQL", level: 72, category: "Backend", icon: "📊" },
  { name: "Next.js", level: 92, category: "Frontend", icon: "▲" },
  { name: "Tailwind CSS", level: 94, category: "Frontend", icon: "🎨" }
];

export const experiences: Experience[] = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Infronex IT Solutions",
    period: "2025 - ongoing",
    description: "A Frontend Developer specializes in creating responsive and interactive user interfaces using HTML, CSS, JavaScript, and modern frameworks like React. They focus on delivering seamless user experiences with clean, efficient, and visually appealing designs.",
    type: "work"
  },
  {
    id: 2,
    title: "Master Of Business Administration",
    company: "Nandha Engineering College",
    period: "2023 - 2025",
    description: "Master’s in Finance and Business Analytics integrates financial management with data analytics, equipping graduates to analyze, interpret, and solve business problems. It builds strong skills in financial decision-making, data visualization, and business strategy.",
    type: "education"
  },
  {
    id: 3,
    title: "Bachelor of commerce with Computer Applications",
    company: "Nandha Arts and Science College",
    period: "2020 - 2023",
    description: "Bachelor of Commerce with Computer Applications combines core commerce subjects with computer science and application skills. It equips graduates with knowledge in accounting, finance, and IT to meet modern business and technology needs.",
    type: "education"
  }
];