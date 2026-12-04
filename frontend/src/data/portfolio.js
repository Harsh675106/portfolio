import {
  FaCamera,
  FaCameraRetro,
  FaCode,
  FaFacebookF,
  FaGamepad,
  FaGithub,
  FaHandsHelping,
  FaInstagram,
  FaLaptopCode,
  FaLinkedinIn,
  FaMusic,
  FaPaintBrush,
  FaPlaneDeparture,
  FaPuzzlePiece,
  FaRocket,
  FaTrophy,
  FaUserTie,
  FaBrain,
  FaCogs,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export const PROFILE = {
  name: "Harsh Kumar",
  role: "AI/ML Engineer & Full-Stack Developer",
  shortRole: "AI/ML · Full-Stack",
  college: "Guru Nanak Dev Engineering College",
  collegeShort: "GNDEC",
  location: "Ludhiana, Punjab, India",
  timezone: "Asia/Kolkata",
  email: "harshkumar58600@gmail.com",
  phone: "+91 81988 70725",
  phoneHref: "tel:+918198870725",
  resume: "/Resume.pdf",
  site: "https://harshlive.vercel.app",
  github: "https://github.com/Harsh675106",
  availability: "Open to internships & SDE roles",
};

export const SOCIALS = [
  { label: "GitHub", handle: "Harsh675106", href: "https://github.com/Harsh675106", icon: FaGithub },
  {
    label: "LinkedIn",
    handle: "harsh-kumar",
    href: "https://linkedin.com/in/harsh-kumar-116423316",
    icon: FaLinkedinIn,
  },
  { label: "X", handle: "@HarshKumar71157", href: "https://x.com/HarshKumar71157", icon: FaXTwitter },
  {
    label: "Instagram",
    handle: "@hars.hkumar4299",
    href: "https://www.instagram.com/hars.hkumar4299/",
    icon: FaInstagram,
  },
  {
    label: "Facebook",
    handle: "Harsh Kumar",
    href: "https://www.facebook.com/profile.php?id=100093563294785",
    icon: FaFacebookF,
  },
];

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "milestones", label: "Milestones" },
  { id: "contact", label: "Contact" },
];

/** Old routes and hashes from the previous version of the site, mapped to the new section ids. */
export const LEGACY_TARGETS = {
  "/about": "about",
  "/projects": "work",
  "/skills": "skills",
  "/achievements": "milestones",
  "/contact": "contact",
  "#home": "home",
  "#projects-section": "work",
  "#achievements": "milestones",
};

export const HERO_ROLES = ["Machine Learning", "Generative AI", "Full-Stack Web", "LLM Agents", "Flutter Apps"];

export const ABOUT = {
  manifesto:
    "I'm Harsh — a Computer Science undergrad who turns machine-learning ideas into products people actually use. I design, train and ship end to end: PyTorch models, FastAPI services and fast, polished React interfaces.",
  intro:
    "I am a passionate B.Tech CSE student focused on full-stack web development, aiming to become a top software developer. I love building fast, clean, and user-friendly apps that solve real-world problems.",
  summary:
    "Computer Science undergraduate with strong problem-solving skills and hands-on experience in AI, full-stack and Android development — enthusiastic about AI integration, learning new technologies and collaborating in diverse teams to build practical, impactful software.",
  stats: [
    { value: 8.56, decimals: 2, suffix: "", label: "CGPA at GNDEC", note: "out of 10" },
    { value: 2, decimals: 0, suffix: "", pad: 2, label: "Internships", note: "AI · Android" },
    { value: 3, decimals: 0, suffix: "", pad: 2, label: "AI products", note: "health · finance · agents" },
    { value: 10, decimals: 0, suffix: "+", label: "Projects built", note: "web, AI & mobile" },
  ],
  signals: [
    { label: "Focus", value: "AI / ML · GenAI" },
    { label: "Core stack", value: "React · Node · FastAPI" },
    { label: "App dev", value: "Flutter & Firebase" },
  ],
};

export const JOURNEY = [
  {
    type: "Education",
    period: "2023",
    title: "Senior Secondary (Class XII)",
    org: "Sanatan Dharam Parcharak Senior Secondary School",
    place: "Ludhiana, Punjab",
    metric: "92.8%",
    points: ["Graduated with 92.8% before stepping into Computer Science & Engineering."],
  },
  {
    type: "Education",
    period: "Aug 2023 — Present",
    title: "B.Tech, Computer Science & Engineering",
    org: "Guru Nanak Dev Engineering College (GNDEC)",
    place: "Ludhiana, Punjab",
    metric: "8.56 / 10 CGPA",
    points: [
      "Pursuing CSE while building AI/ML and full-stack products outside the classroom.",
      "Active in hackathons, the NSS and technical events on campus.",
    ],
  },
  {
    type: "Internship",
    period: "Jun — Jul 2025",
    title: "Android Development Trainee",
    org: "ThinkNext Technologies Pvt. Ltd.",
    place: "Mohali, Punjab",
    metric: "Flutter · Firebase",
    points: [
      "Completed hands-on training in mobile app development using Dart and Flutter.",
      "Gained practical experience with Firebase authentication, databases and Flutter state management.",
      "Developed cross-platform prototypes demonstrating Flutter and state management.",
    ],
  },
  {
    type: "Leadership",
    period: "2025 — 2026",
    title: "Executive Member",
    org: "Training & Placement Cell, GNDEC",
    place: "Ludhiana, Punjab",
    metric: "Placements",
    points: ["Coordinating student placement activities and assisting in organising recruitment drives."],
  },
  {
    type: "Internship",
    period: "Jun — Jul 2026",
    title: "Artificial Intelligence Intern",
    org: "WhiteHat Coders",
    place: "Mohali, Punjab",
    metric: "ML · DL · GenAI",
    points: [
      "Gained hands-on experience in Core Python, Machine Learning, Deep Learning and Generative AI / LLMs.",
      "Worked with NumPy, Pandas, data visualisation, API integration and AI model deployment.",
    ],
  },
];

export const SKILL_GROUPS = [
  {
    id: "ai",
    title: "AI / Machine Learning",
    blurb: "From notebooks to shipped features: models, LLM pipelines and inference APIs inside real products.",
    items: [
      "Python",
      "PyTorch",
      "Scikit-Learn",
      "NumPy",
      "Pandas",
      "Deep Learning",
      "GenAI · LLMs",
      "NLP",
      "Computer Vision",
      "RAG · ChromaDB",
      "Model deployment",
      "Monte Carlo",
    ],
  },
  {
    id: "web",
    title: "Full-Stack Engineering",
    blurb: "Fast interfaces on top of clean APIs and well-modelled data.",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "FastAPI",
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "API integration",
    ],
  },
  {
    id: "lang",
    title: "Languages",
    blurb: "Java is the language I'm most fluent in — my go-to for logic, OOP and backend thinking.",
    items: ["Java", "Python", "JavaScript", "HTML", "CSS"],
    highlight: "Java",
  },
  {
    id: "mobile",
    title: "Mobile",
    blurb: "Cross-platform apps with Flutter, from prototype to release.",
    items: ["Flutter", "Dart", "Firebase Auth", "Firestore", "State management", "Android Studio"],
  },
  {
    id: "tools",
    title: "Developer Tools",
    blurb: "The everyday kit.",
    items: ["VS Code", "Git", "GitHub", "Postman", "Android Studio", "Vercel"],
  },
];

export const MARQUEE_TOP = ["Python", "PyTorch", "Scikit-Learn", "FastAPI", "React.js", "Node.js", "PostgreSQL", "Flutter"];
export const MARQUEE_BOTTOM = ["Machine Learning", "Deep Learning", "Generative AI", "Full Stack", "LLM Agents", "Mobile"];

export const FEATURED_PROJECTS = [
  {
    id: "medcore",
    name: "MedCoreAI",
    tagline: "AI-driven diagnostic dialogue system",
    category: "AI · Healthcare",
    status: "Live",
    description:
      "An AI healthcare assistant for symptom-based disease assessment — interactive follow-up questioning, medical image analysis, report interpretation and preliminary guidance.",
    highlights: [
      "Disease predictions with confidence scores from PyTorch models behind FastAPI",
      "Medical image + report analysis, with Hindi translation of follow-up questions",
      "Diet & home-care guidance, chat history, file uploads and downloadable PDF reports",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "PyTorch", "PostgreSQL", "Prisma"],
    image: { base: "/MedCoreAi", formats: ["avif", "webp", "png"], width: 1902, height: 976 },
    links: [
      { label: "Live demo", href: "https://diagnose-system.vercel.app" },
      { label: "Source", href: "https://github.com/Harsh675106/Diagnose-System" },
    ],
  },
  {
    id: "financeiq",
    name: "FinanceIQ",
    tagline: "AI-powered financial intelligence",
    category: "AI · Fintech",
    status: "Live",
    description:
      "A financial intelligence platform to track transactions, analyse spending, manage budgets, plan goals and monitor portfolio performance.",
    highlights: [
      "AI financial assistant, transaction anomaly detection and risk assessment",
      "10,000-run Monte Carlo simulations with portfolio optimisation",
      "Cash-flow forecasting and market insights on live dashboards",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "FastAPI", "scikit-learn"],
    image: { base: "/finance", formats: ["avif", "webp", "png"], width: 1920, height: 980 },
    links: [
      { label: "Live demo", href: "https://finance-iq-frontend.vercel.app" },
      { label: "Source", href: "https://github.com/Harsh675106/financeIQ" },
    ],
  },
  {
    id: "aether",
    name: "Aether AI",
    tagline: "Voice-first desktop AI assistant",
    category: "AI · Agents",
    status: "In development",
    description:
      "A desktop assistant for voice and text — intelligent conversations, automated command execution and a local LLM, with live web answers when the question needs them.",
    highlights: [
      "Voice + text conversations with automated command execution",
      "Web, image and video search with saved history",
      "Integrated browser with automated navigation and interactions",
    ],
    stack: ["Tauri 2", "Rust", "React", "FastAPI", "Ollama", "ChromaDB"],
    visual: "aether",
    links: [{ label: "Source", href: "https://github.com/Harsh675106/Aether-AI" }],
  },
];

export const MORE_PROJECTS = [
  {
    id: "noteshelf",
    name: "NoteShelf",
    description: "Local-first Flutter notes app with AI summaries, OCR and encrypted private folders.",
    stack: ["Flutter", "Dart", "OpenRouter"],
    image: { base: "/startimg", formats: ["avif", "webp", "png"], width: 784, height: 820 },
    href: "https://github.com/Harsh675106/Noteshelf/releases",
  },
  {
    id: "trendify",
    name: "E-Commerce Website",
    description: "Full-stack shopping platform with filters, cart and Razorpay payments (test mode).",
    stack: ["EJS", "Node", "Razorpay"],
    image: { base: "/trendify", formats: ["avif", "webp", "png"], width: 1888, height: 977 },
    href: "https://trendify-ecommerce-web.onrender.com",
  },
  {
    id: "news",
    name: "News Application",
    description: "A news website using React and NewsAPI with category filtering.",
    stack: ["React", "NewsAPI", "Node"],
    image: { base: "/tazakhabar", formats: ["avif", "webp", "png"], width: 1880, height: 972 },
    href: "https://news-v9gy.vercel.app/",
  },
  {
    id: "portfolio",
    name: "Portfolio Website",
    description: "This site — React, GSAP ScrollTrigger, Lenis, Motion and Tailwind.",
    stack: ["React", "GSAP", "Tailwind"],
    image: { base: "/portfolio", formats: ["avif", "webp", "png"], width: 1920, height: 980 },
    href: "https://harshlive.vercel.app",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Executive Member",
    subtitle: "Training & Placement Cell · GNDEC",
    description:
      "Served as an Executive Member of the Training and Placement Cell, facilitating student placements and industry interactions.",
    icon: FaUserTie,
  },
  {
    title: "Smart India Hackathon 2024",
    subtitle: "Participating team member",
    description:
      "Participated in SIH 2024, focusing on innovative solutions for real-world problems while collaborating with a diverse team.",
    icon: FaTrophy,
  },
  {
    title: "Quiz Phonics",
    subtitle: "Winner · GNE",
    description: "Won the Quiz Phonics competition at GNE, showcasing knowledge and quick thinking.",
    icon: FaBrain,
  },
  {
    title: "Tech Hustle",
    subtitle: "Hackathon · GNE",
    description: "Took part in Tech Hustle, a hackathon at GNE, showcasing problem-solving and innovation.",
    icon: FaLaptopCode,
  },
  {
    title: "NSS Volunteer",
    subtitle: "National Service Scheme · GNE",
    description: "Active member of the National Service Scheme, engaging in community service and social initiatives.",
    icon: FaHandsHelping,
  },
  {
    title: "Technical Engagement",
    subtitle: "Events & workshops · GNE",
    description:
      "Engaged in technical events and workshops at GNE, sharpening software development and teamwork skills.",
    icon: FaCogs,
  },
  {
    title: "Projects & Hackathons",
    subtitle: "Builder · GNE",
    description:
      "Participated in numerous projects and hackathons at GNE, working collaboratively to develop innovative solutions.",
    icon: FaRocket,
  },
];

export const HOBBIES = [
  { label: "Gaming", icon: FaGamepad },
  { label: "Music", icon: FaMusic },
  { label: "Photo Editing", icon: FaCameraRetro },
  { label: "Traveling", icon: FaPlaneDeparture },
  { label: "Photography", icon: FaCamera },
  { label: "Coding", icon: FaCode },
  { label: "Crafting", icon: FaPaintBrush },
  { label: "Puzzles", icon: FaPuzzlePiece },
];

export const LOCATION = {
  coordinates: [30.85835, 75.86031],
  zoom: 16,
};
