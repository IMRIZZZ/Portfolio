/*
 * ============================================================================
 * PORTFOLIO DATA — single source of truth
 * ============================================================================
 * Edit this file to update your portfolio. Every component reads from here.
 * Any `liveUrl` or `githubUrl` left as "" will hide that button automatically.
 * All values below are extracted from Rizwan Qureshi's resume.
 * ============================================================================
 */

export type SocialIcon = "github" | "linkedin" | "mail" | "phone";

export interface SocialLink {
  label: string;
  url: string;
  icon: SocialIcon;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  type: string;
  startDate: string;
  endDate: string;
  description: string[];
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  grade: string;
  coursework: string[];
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string[];
  stack: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

export interface PersonalInfo {
  name: string;
  title: string;
  headline: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
}

export interface PortfolioData {
  personal: PersonalInfo;
  socials: SocialLink[];
  skills: { categories: SkillCategory[] };
  experience: Experience[];
  education: Education[];
  projects: Project[];
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Rizwan Qureshi",
    title: "Full-Stack Web & Mobile Developer",
    headline: "Software Engineer | Product Builder",
    summary:
      "Results-driven Full-Stack Web & Mobile Developer with expertise in building scalable, production-ready applications using React, Next.js, Node.js, and Flutter. Adept at leveraging AI-assisted development workflows to accelerate the software development life cycle (SDLC), optimize code quality, and architect efficient end-to-end business solutions. Combines an MBA in E-Commerce with deep technical proficiency to bridge complex business requirements with robust cross-platform solutions.",
    location: "Gwalior (Pin Code: 474001), MP, India",
    email: "rizwankhanmarch.com@gmail.com",
    phone: "+91 8770551404",
    github: "https://github.com/IMRIZZZ",
    linkedin: "https://www.linkedin.com/in/rizwan-qureshi-004160381",
  },
  socials: [
    { label: "GitHub", url: "https://github.com/IMRIZZZ", icon: "github" },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/rizwan-qureshi-004160381",
      icon: "linkedin",
    },
    {
      label: "Email",
      url: "mailto:rizwankhanmarch.com@gmail.com",
      icon: "mail",
    },
    { label: "Phone", url: "tel:+918770551404", icon: "phone" },
  ],
  skills: {
    categories: [
      {
        name: "Programming Languages",
        skills: [
          "TypeScript",
          "JavaScript (ES6+)",
          "Dart",
          "Python",
          "Java",
          "Kotlin",
          "C/C++",
          "SQL",
        ],
      },
      {
        name: "Frontend & Web",
        skills: [
          "React.js",
          "Next.js",
          "Node.js",
          "Express.js",
          "Vite",
          "HTML5",
          "CSS3",
          "Responsive UI/UX Design",
        ],
      },
      {
        name: "Mobile App Development",
        skills: [
          "Flutter",
          "Android SDK",
          "Kotlin MethodChannels",
          "Material 3",
          "Cross-Platform Architecture",
        ],
      },
      {
        name: "Backend & Databases",
        skills: [
          "RESTful APIs",
          "tRPC",
          "Firebase Auth",
          "Cloud Firestore",
          "MySQL/TiDB",
          "Drizzle ORM",
          "SQLite",
        ],
      },
      {
        name: "Architecture & Security",
        skills: [
          "State Management (Provider)",
          "Server-Side Validation (Zod)",
          "RBAC",
          "Offline Caching",
        ],
      },
      {
        name: "Tools & Methodologies",
        skills: [
          "Git",
          "GitHub",
          "Vercel",
          "Android Studio",
          "CI/CD",
          "Agile/Scrum",
          "LLM Integration",
          "Prompt Engineering",
        ],
      },
    ],
  },
  experience: [
    {
      role: "Software Development Intern",
      company: "Spaziox India",
      location: "Pune, India (Remote)",
      type: "Internship",
      startDate: "March 2026",
      endDate: "September 2026",
      description: [
        "Architected and deployed a cross-platform e-commerce application using Flutter and Kotlin, integrating scalable product catalogs, secure checkout workflows, and a comprehensive backend admin dashboard.",
        "Engineered a high-performance network security application featuring custom DNS filtering and VPN-based traffic routing, earning formal recognition from leadership for technical excellence and rapid feature delivery.",
      ],
    },
  ],
  education: [
    {
      degree: "Master of Business Administration (MBA)",
      field: "E-Commerce",
      institution: "Jiwaji University",
      location: "Gwalior, MP, India",
      startDate: "2024",
      endDate: "2026",
      grade: "CGPA: 8.05 / 10",
      coursework: [
        "Web Technologies",
        "Database Management Systems (DBMS)",
        "Software Engineering & Project Management",
        "Enterprise Resource Planning (ERP)",
        "Data Mining",
        "Object-Oriented Programming (OOP)",
      ],
    },
    {
      degree: "Bachelor of Commerce",
      field: "B.Com",
      institution: "M.L.B. College, Jiwaji University",
      location: "Gwalior, India",
      startDate: "2021",
      endDate: "2024",
      grade: "AGPA: 6.38 / 10",
      coursework: [
        "Financial Accounting",
        "Business Management",
        "Economics",
        "Quantitative Analysis",
      ],
    },
  ],
  projects: [
    {
      id: "riz-link-shortener",
      name: "Riz Link Shortener",
      tagline: "Full-Stack Web App",
      description: [
        "Engineered a scalable URL shortener with low-latency redirects, utilizing AI workflows to accelerate schema migrations.",
        "Implemented robust end-to-end type safety using tRPC and Zod validation, alongside authenticated sessions and owner-scoped link management.",
      ],
      stack: [
        "React",
        "TypeScript",
        "Express.js",
        "tRPC",
        "Drizzle ORM",
        "MySQL/TiDB",
        "Vercel",
      ],
      liveUrl: "https://riz-link-shortener.vercel.app/",
      githubUrl: "",
      featured: true,
    },
    {
      id: "ats-resume-tailor",
      name: "ATS Resume Tailor",
      tagline: "AI-Powered SaaS",
      description: [
        "Developed a privacy-first AI optimization tool utilizing the Gemini API to analyze job descriptions and generate ATS-compliant tailored resumes in real-time.",
        "Designed efficient serverless workflows and iterative refinement loops to analyze skill gaps and format output.",
      ],
      stack: [
        "Next.js",
        "TypeScript",
        "Gemini API",
        "Serverless API Routes",
        "Document Parsing",
        "Vercel",
      ],
      liveUrl: "https://atsresumetailorwork.vercel.app/",
      githubUrl: "",
      featured: true,
    },
    {
      id: "premium-iptv",
      name: "Premium IPTV Streaming Application",
      tagline: "Mobile App",
      description: [
        "Developed a high-performance streaming application bridging Flutter and native Android SDK via Kotlin MethodChannels.",
        "Integrated advanced native features including background playlist processing, Android Picture-in-Picture (PiP) mode, intuitive gesture controls, and Role-Based Access Control (RBAC) for premium subscriptions.",
      ],
      stack: [
        "Flutter",
        "Kotlin",
        "Android SDK",
        "Firebase",
        "Cloud Firestore",
        "Kotlin MethodChannels",
      ],
      liveUrl:
        "https://www.linkedin.com/feed/update/urn:li:activity:7485351121566228480/",
      githubUrl: "",
      featured: true,
    },
    {
      id: "bodydata",
      name: "BodyData – Wellness Tracking App",
      tagline: "Mobile App",
      description: [
        "Built and published a multi-profile offline-first Android application, implementing comprehensive state management and interactive data visualization charts.",
        "Engineered reliable data synchronization utilizing UID-scoped Firestore rules and SharedPreferences for offline caching.",
      ],
      stack: [
        "Flutter",
        "Dart",
        "Firebase Authentication",
        "Cloud Firestore",
        "Provider State Management",
      ],
      liveUrl: "https://github.com/IMRIZZZ/BodyData/releases",
      githubUrl: "https://github.com/IMRIZZZ/BodyData",
      featured: false,
    },
    {
      id: "farmer-eats",
      name: "FarmerEats Marketplace App",
      tagline: "Flutter Marketplace",
      description: ["A polished multi-step farmer marketplace app with REST API integration and custom onboarding and UX flows.", "Explore the source code and project details on GitHub."],
      stack: ["Flutter", "Dart", "REST API", "Mobile UX"],
      liveUrl: "",
      githubUrl: "https://github.com/IMRIZZZ/FarmerEats-Flutter-App",
      featured: false,
    },
    {
      id: "venture-builders-frontend",
      name: "Venture Builders",
      tagline: "Web Platform",
      description: ["A responsive TypeScript frontend for a venture-building platform, designed to present startup programs and information clearly.", "Explore the source code and project details on GitHub."],
      stack: ["TypeScript", "React", "Frontend", "Responsive UI"],
      liveUrl: "",
      githubUrl: "https://github.com/IMRIZZZ/venture-builders-frontend",
      featured: false,
    },
    {
      id: "storewise-assignment-submission",
      name: "Storewise",
      tagline: "Web Application",
      description: ["A JavaScript web project built as an assignment submission, with an interactive interface and practical application flows.", "Explore the source code and project details on GitHub."],
      stack: ["JavaScript", "HTML", "CSS", "Web"],
      liveUrl: "",
      githubUrl: "https://github.com/IMRIZZZ/storewise-assignment-submission",
      featured: false,
    },
    {
      id: "gwalior-plots",
      name: "Gwalior Plots",
      tagline: "Real Estate Website",
      description: ["A property-focused website presenting plot listings and information for the Gwalior area.", "Explore the source code and project details on GitHub."],
      stack: ["HTML", "CSS", "JavaScript", "Real Estate"],
      liveUrl: "https://sewan-gwalior-plots-flora.vercel.app",
      githubUrl: "https://github.com/IMRIZZZ/gwalior-plots",
      featured: false,
    },
    {
      id: "to-do-list-app",
      name: "To-Do List App",
      tagline: "Flutter App",
      description: ["A lightweight Flutter task-list application for organizing everyday tasks on mobile.", "Explore the source code and project details on GitHub."],
      stack: ["Flutter", "Dart", "Mobile"],
      liveUrl: "",
      githubUrl: "https://github.com/IMRIZZZ/to-do-list-app",
      featured: false,
    },
    {
      id: "oibsip-login",
      name: "Login & Signup UI",
      tagline: "Web UI",
      description: ["A clean login and registration interface created as part of the OIBSIP Level 2 project series.", "Explore the source code and project details on GitHub."],
      stack: ["HTML", "CSS", "JavaScript", "Authentication UI"],
      liveUrl: "https://oibsip-level2-login-frontend.vercel.app",
      githubUrl: "https://github.com/IMRIZZZ/OIBSIP-Level2-Login-Frontend",
      featured: false,
    },
    {
      id: "oibsip-todo",
      name: "To-Do App",
      tagline: "Web App",
      description: ["A browser-based task manager from the OIBSIP Level 2 series, built around simple task entry and organization.", "Explore the source code and project details on GitHub."],
      stack: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://oibsip-level2-todo-app.vercel.app",
      githubUrl: "https://github.com/IMRIZZZ/OIBSIP-Level2-Todo-App",
      featured: false,
    },
    {
      id: "oibsip-calculator",
      name: "Calculator",
      tagline: "Web Utility",
      description: ["A compact browser calculator with a straightforward interface for common arithmetic operations.", "Explore the source code and project details on GitHub."],
      stack: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://oibsip-level2-calculator.vercel.app",
      githubUrl: "https://github.com/IMRIZZZ/OIBSIP-Level2-Calculator",
      featured: false,
    },
    {
      id: "oibsip-tribute",
      name: "Tribute Page",
      tagline: "Web Page",
      description: ["A responsive tribute page from the OIBSIP Level 2 series, focused on readable presentation and page layout.", "Explore the source code and project details on GitHub."],
      stack: ["HTML", "CSS", "Responsive Design"],
      liveUrl: "https://oibsip-level2-tribute-page.vercel.app",
      githubUrl: "https://github.com/IMRIZZZ/OIBSIP-Level2-Tribute-Page",
      featured: false,
    },
  ],
};
