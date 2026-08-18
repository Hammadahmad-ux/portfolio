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

export type StoreLink = { label: string; href: string };

export type Project = {
  title: string;
  year: string;
  href?: string;
  image?: string;
  storeLinks?: StoreLink[];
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
  title: "Full-Stack Developer & AI Automation Builder",
  tagline:
    "Building web apps, mobile apps, and AI-powered automation systems that turn ideas into working products.",
  summary:
    "Full-Stack Developer with 3+ years of experience helping startups, businesses, and entrepreneurs turn ideas into working digital products. Specializes in web applications, cross-platform mobile apps, and AI-powered automation systems that are fast, reliable, and built to scale.",
  about:
    "I'm a Full-Stack Developer with 3+ years of experience helping startups, businesses, and entrepreneurs turn ideas into working digital products. I specialize in web applications, cross-platform mobile apps, and AI-powered automation systems that are fast, reliable, and built to scale.\n\nMy core stack includes Next.js & React.js, Flutter (iOS & Android), Node.js & Express, Firebase & Supabase, and workflow automation with n8n. I also build AI voice agents and automation systems using the Claude and Gemini APIs — including voice agents that handle bookings and calls, and workflows that take repetitive work off a team's plate entirely.\n\nFrom concept to deployment, I focus on shipping products that actually work — not half-finished demos.",
  location: "Sahiwal District, Punjab, Pakistan",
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
  { kind: "count", to: 7, suffix: "+", label: "Full-stack projects" },
  { kind: "text", big: "Web + Mobile", label: "Product focus" },
  { kind: "text", big: "Real-time", label: "Systems experience" },
];

export const clientProjects: Project[] = [
  {
    title: "Tourch - Reliable Rides (Ride-Hailing Platform)",
    year: "2026",
    image: "/portfolio-images/tourchgo-ride-sharing.png",
    storeLinks: [
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/tourch-reliable-rides/id6772714557",
      },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.tourchgo.rides",
      },
    ],
    description:
      "Developed this scalable ride-hailing platform for a USA-based client, delivering a seamless experience for instant bookings, scheduled rides, and rider rewards. Deployed using Docker, Redis, and Google Cloud (GCP) for high performance and scalability, with Stripe integrated for secure cashless payments — a reliable, production-ready transportation solution. Live on the App Store & Google Play — US market (Houston & Dallas).",
    stack: ["React Native", "NestJS", "Docker", "Redis", "Google Cloud", "Stripe"],
    highlights: [
      "Rider, driver, and admin apps",
      "Live driver tracking and in-app chat",
      "Cashless payments via Stripe",
      "Safety Center with trip PIN and emergency contacts",
      "Docker + Redis + GCP deployment",
      "Live on App Store & Google Play (Houston & Dallas)",
    ],
  },
  {
    title: "SSP Statify - Real-Time Esports Data Pipeline & Broadcast Engine",
    year: "2025 - Present",
    href: "https://sspstatify.com/",
    image: "/portfolio-images/ssp-statify-esports-pipeline.png",
    description:
      "Real-time esports data pipeline and broadcast engine that ingests, processes, and streams live match data with minimal latency. Leverages Apache Kafka, Redis, PostgreSQL, and WebSockets to deliver scalable, fault-tolerant processing and real-time analytics — live match dashboards, standings, and OBS-ready broadcast overlays used in production esports streams.",
    stack: ["Node.js", "Apache Kafka", "Redis", "PostgreSQL", "WebSocket", "OBS"],
    highlights: [
      "Live match data pipeline",
      "Kafka-backed real-time processing",
      "Fault-tolerant, scalable architecture",
      "Automated standings and MVP system",
      "OBS broadcast overlay integration",
      "Used in production esports streams",
    ],
  },
  {
    title: "Lockabea - Next.js E-Commerce Store",
    year: "2025",
    href: "https://lockabea.com/",
    image: "/portfolio-images/lockabea-ecommerce.png",
    description:
      "High-performance e-commerce store built for a Canadian client using Next.js. Includes Stripe (US & Canada) and Klarna payment integrations, a custom promo code system, and a secure admin dashboard protected with Google 2FA — plus real-time traffic monitoring and detailed sales analytics.",
    stack: ["Next.js", "Stripe", "Klarna", "Google 2FA", "Analytics"],
    highlights: [
      "Stripe (US & Canada) and Klarna checkout",
      "Custom promo code system",
      "Admin dashboard with Google 2FA",
      "Real-time traffic monitoring",
      "Sales analytics dashboard",
    ],
  },
  {
    title: "Cricket Analytics SaaS Platform",
    year: "2025",
    image: "/portfolio-images/cricket-analytics-saas.png",
    description:
      "Cricket analytics SaaS platform for a Pakistani client, transforming ball-by-ball match data and video feeds into actionable insights. Delivers detailed player, team, venue, and head-to-head analysis to help analysts evaluate performance across every phase of the game, with a secure role-based admin dashboard.",
    stack: ["Data Analytics", "SaaS", "Role-based Auth"],
    highlights: [
      "Ball-by-ball match data processing",
      "Player, team, and venue analytics",
      "Head-to-head performance analysis",
      "Role-based admin dashboard",
    ],
  },
  {
    title: "Onyx Barbers - Barbershop Website",
    year: "2026",
    href: "https://onyx-barbers-two.vercel.app/",
    image: "/portfolio-images/onyx-barbers-thumbnail.webp",
    description:
      "Premium barbershop website built around bookings, services, gallery browsing, and a minimal editorial visual identity.",
    stack: ["Wix Studio", "Responsive Design", "Booking UX"],
    highlights: [
      "Booking-first navigation",
      "Services and gallery experience",
      "Editorial black-and-white visual system",
      "Responsive layout",
    ],
  },
];

export const automationProjects: Project[] = [
  {
    title: "WhatsApp AI Agent",
    year: "2025",
    image: "/portfolio-images/whatsapp-ai-agent.png",
    description:
      "Built an AI-powered WhatsApp automation agent that handles customer conversations end-to-end — answering questions instantly, qualifying leads, booking appointments, and syncing with a CRM for human handoff when needed. Runs 24/7, automating what would otherwise be manual customer support and lead capture.",
    stack: ["n8n", "WhatsApp Business API", "CRM Integration", "AI Automation"],
    highlights: [
      "Instant AI-powered customer conversations",
      "Automated lead qualification",
      "Appointment booking via WhatsApp",
      "CRM sync with human handoff",
      "Runs 24/7",
    ],
  },
  {
    title: "Home Services AI Dispatcher",
    year: "2025",
    image: "/portfolio-images/home-services-ai-dispatcher.png",
    description:
      "An AI-powered dispatch system for home service businesses (plumbing, electrical, HVAC). Answers incoming calls and messages, qualifies service requests, finds the best available time slot, books the job, and assigns the right technician automatically — with instant CRM alerts to the team. Built with n8n, Supabase, and voice AI, designed modularly so the same system configures for different service industries without changing core logic.",
    stack: ["n8n", "Supabase", "Voice AI", "Workflow Automation"],
    highlights: [
      "Answers calls and messages automatically",
      "Qualifies service requests",
      "Automated scheduling and technician assignment",
      "Instant CRM alerts to the team",
      "Modular across service industries",
    ],
  },
  {
    title: "Real Estate Speed-to-Lead / CRM Dashboard",
    year: "2025",
    image: "/portfolio-images/real-estate-speed-to-lead-crm.png",
    description:
      "A lead management system built for a real estate client — captures leads instantly from multiple channels (website, Facebook, Zillow, Instagram), tracks response time in real time, and automates follow-ups to convert leads faster. Reduced average speed-to-lead response time significantly and gave the team a live view of every lead from capture to closing.",
    stack: ["n8n", "CRM Automation", "Lead Management", "Real-Time Analytics"],
    highlights: [
      "Multi-channel lead capture",
      "Real-time response tracking",
      "Automated follow-up sequences",
      "Reduced speed-to-lead response time",
      "Live lead-to-close dashboard",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "NutriPak - AI-Powered Nutrition & Diet Platform",
    year: "2026",
    href: "https://github.com/Hammadahmad-ux/nutripak",
    image: "/portfolio-images/nutripak-nutrition-app.png",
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
    title: "Apple Clone - Django E-Commerce Web Application",
    year: "2024",
    href: "https://github.com/Hammadahmad-ux/Apple-clone-django-project",
    image: "/portfolio-images/apple-clone-ecommerce.png",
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
    company: "SadaWorks",
    role: "Full-Stack Developer & AI Automation Builder",
    type: "Professional Role",
    period: "Mar 2024 - Present",
    description:
      "Full-Stack Developer & AI Automation Specialist, building web apps, mobile apps, and AI-powered automation solutions for small and mid-sized businesses.",
    bullets: [
      "Shipped Tourch - Reliable Rides, a full ride-hailing platform (rider app, driver app, admin console, backend) live on the App Store and Google Play for the US market (Houston & Dallas), built end-to-end in 1.5 months.",
      "Built native iOS and Android apps using React Native, with a NestJS backend, real-time tracking, in-app chat, cashless payments, and a built-in Safety Center.",
      "Developed AI-powered voice receptionist systems for service-based businesses, automating call handling and appointment booking.",
      "Built full-stack web and mobile applications using React, Next.js, Django, and Flutter — from architecture through deployment.",
      "Designed backend systems and integrations using Firebase, Supabase, and n8n to automate multi-step business workflows.",
      "Developed custom AI agents using Claude and Gemini APIs for client-facing automation and internal operations.",
      "Handled end-to-end delivery — requirements gathering, technical design, development, and support — across multiple client projects.",
    ],
  },
];

export const education: Education = {
  school: "COMSATS University Islamabad",
  campus: "Sahiwal Campus",
  degree: "Bachelor of Applied Science (BASc), Computer Science",
  period: "2023 - 2027",
  detail: "BS Computer Science student focused on full-stack product development.",
  coursework: ["Django", "React.js", "Node.js", "Flutter", "Full-stack development"],
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "Dart", "HTML5", "CSS3", "SQL"],
  },
  {
    title: "Frameworks",
    skills: ["Django", "Node.js", "Express.js", "React.js", "Next.js", "NestJS", "Flutter", "React Native"],
  },
  {
    title: "AI & Automation",
    skills: ["n8n", "Claude API", "Gemini API", "AI Voice Agents"],
  },
  {
    title: "Backend / Realtime",
    skills: ["REST APIs", "WebSocket", "Firebase", "Supabase", "Apache Kafka", "Redis", "Electron"],
  },
  {
    title: "Payments & Infra",
    skills: ["Stripe", "Klarna", "Docker", "Google Cloud (GCP)"],
  },
  {
    title: "Databases",
    skills: ["MySQL", "SQLite", "Firestore", "PostgreSQL"],
  },
  {
    title: "Tools & Practices",
    skills: ["Git", "GitHub", "Agile/Scrum", "Clean Architecture", "OBS Integration"],
  },
];

export const certifications: string[] = [
  "n8n Workflow Automation - Complete Course",
  "Flutter & Dart - The Complete Guide - Coursera",
  "Django Web Development - Coursera",
  "Meta Back-End Developer - Coursera",
  "React Basics - Meta / Coursera",
];

export const languages: string[] = ["English", "Urdu"];

export const budgetOptions: string[] = [
  "Internship role",
  "Freelance project",
  "Collaboration",
  "Full-stack build",
  "Let's discuss",
];
