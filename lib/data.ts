/**
 * Centralized site content.
 * Update profile, skills, projects, experience, and contact details here.
 */

export type NavLink = { label: string; href: string };

export type SocialKind = "github" | "email" | "phone" | "location";
export type Social = {
  kind: SocialKind;
  label: string;
  value: string;
  href: string;
};

export type Stat =
  | { kind: "count"; to: number; suffix?: string; label: string }
  | { kind: "text"; big: string; label: string };

export type Project = {
  title: string;
  year: string;
  href?: string;
  description: string;
  stack: string[];
  highlights: string[];
};

export type Experience = {
  company: string;
  role: string;
  type: string;
  period: string;
  description: string;
  bullets: string[];
};

export type Education = {
  school: string;
  campus: string;
  degree: string;
  period: string;
  cgpa: string;
  rank: string;
  detail: string;
  coursework: string[];
};

export type SkillCategory = {
  title: string;
  skills: string[];
};

export const profile = {
  name: "Hammad Ahmad",
  firstName: "Hammad",
  title: "Full Stack Developer",
  tagline:
    "I build full-stack web, mobile, and real-time systems that turn ideas into working products.",
  summary:
    "Motivated Full Stack Developer skilled in Python, Django, Node.js, JavaScript, React.js, Flutter, Firebase, and full-stack product development. Experienced in building real-time systems, e-commerce platforms, AI-powered apps, responsive UIs, REST APIs, databases, and clean architecture projects. Currently seeking a software engineering internship.",
  about:
    "I am a BS Computer Science student at COMSATS University Islamabad, Sahiwal Campus. I build full-stack applications using Django, Node.js, React.js, Flutter, Firebase, and clean architecture. My work includes AI-powered nutrition apps, real-time esports data systems, and e-commerce platforms.",
  location: "Pakpattan, Pakistan",
  email: "hammadahmadd543@gmail.com",
  phoneDisplay: "+92 306 4233117",
  phoneHref: "+923064233117",
  github: "https://github.com/Hammadahmad-ux",
  resume: "/Hammad-Ahmad-CV.pdf",
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const socials: Social[] = [
  {
    kind: "github",
    label: "GitHub",
    value: "github.com/Hammadahmad-ux",
    href: profile.github,
  },
  {
    kind: "email",
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    kind: "phone",
    label: "Phone",
    value: profile.phoneDisplay,
    href: `tel:${profile.phoneHref}`,
  },
  {
    kind: "location",
    label: "Location",
    value: profile.location,
    href: "#contact",
  },
];

export const stats: Stat[] = [
  { kind: "count", to: 3, suffix: "+", label: "Full-stack projects" },
  { kind: "text", big: "Web + Mobile", label: "Product focus" },
  { kind: "text", big: "Real-time", label: "Systems experience" },
];

export const projects: Project[] = [
  {
    title: "NutriPak - AI-Powered Nutrition & Diet Platform",
    year: "2026",
    href: "https://github.com/Hammadahmad-ux/nutripak",
    description:
      "Cross-platform nutrition app with meal logging, progress analytics, AI diet plan generation, and a unique health-concern engine that maps user health concerns to micronutrient deficiencies and suggests local Pakistani foods.",
    stack: ["Flutter", "Firebase", "Node.js", "TypeScript", "Gemini API"],
    highlights: [
      "Flutter + Firebase mobile app",
      "Node.js / TypeScript cloud functions",
      "AI diet plan generation using Gemini API",
      "Clean MVVM architecture",
      "200+ automated tests",
      "Responsive web admin panel",
    ],
  },
  {
    title: "SSP Statify - Real-Time Esports Data Pipeline & Broadcast Engine",
    year: "2025 - Present",
    href: "https://github.com/Hammadahmad-ux/Real-time-Esoorts-data-pipeline-Broadcast-Engine",
    description:
      "Real-time PUBG tournament platform that processes live match data and pushes stats, rankings, and OBS-ready overlays to live broadcasts.",
    stack: ["Node.js", "Express.js", "WebSocket", "Electron", "OBS"],
    highlights: [
      "Live match data pipeline",
      "WebSocket-based real-time updates",
      "Tournament server",
      "Automated standings and MVP system",
      "OBS broadcast overlay integration",
      "Used in production esports streams",
    ],
  },
  {
    title: "Apple Clone - Django E-Commerce Web Application",
    year: "2025",
    href: "https://github.com/Hammadahmad-ux/Apple-clone-django-project",
    description:
      "Full-stack Apple-inspired e-commerce web app with product catalogue, search, cart, checkout, order history, reviews, authentication, and Django admin backend.",
    stack: ["Django", "Python", "JavaScript", "SQLite"],
    highlights: [
      "Product catalogue",
      "Cart and checkout",
      "User authentication",
      "Order history",
      "Reviews system",
      "Django admin panel",
    ],
  },
];

export const experience: Experience[] = [
  {
    company: "Academic Team Projects",
    role: "Project Engineer",
    type: "Academic Role",
    period: "2024 - 2026",
    description:
      "Built full-stack web and mobile applications using Django, Node.js, React, and Flutter across multiple team projects.",
    bullets: [
      "Led backend development across sprint-based academic projects.",
      "Worked in Agile cycles with code reviews and pair debugging.",
      "Built REST API, database, frontend, and mobile app features across 3+ projects.",
    ],
  },
];

export const education: Education = {
  school: "COMSATS University Islamabad",
  campus: "Sahiwal Campus",
  degree: "Bachelor's in Computer Science",
  period: "2023 - 2026",
  cgpa: "75%",
  rank: "Top 10% of class",
  detail: "BS Computer Science student focused on full-stack product development.",
  coursework: ["Django", "React.js", "Node.js", "Flutter", "Full-stack development"],
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Python", "JavaScript", "Dart", "HTML5", "CSS3", "SQL"],
  },
  {
    title: "Frameworks",
    skills: ["Django", "Node.js", "Express.js", "React.js", "Flutter"],
  },
  {
    title: "Backend / Realtime",
    skills: ["REST APIs", "WebSocket", "Firebase", "Electron"],
  },
  {
    title: "Databases",
    skills: ["MySQL", "SQLite", "Firestore"],
  },
  {
    title: "Tools & Practices",
    skills: ["Git", "GitHub", "Agile/Scrum", "Clean Architecture", "OBS Integration"],
  },
];

export const certifications: string[] = [
  "Flutter & Dart - The Complete Guide - Coursera",
  "Django Web Development - Coursera",
];

export const languages: string[] = ["English", "Urdu"];

export const budgetOptions: string[] = [
  "Internship role",
  "Freelance project",
  "Collaboration",
  "Full-stack build",
  "Let's discuss",
];
