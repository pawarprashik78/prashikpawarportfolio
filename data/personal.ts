import type { PersonalInfo, LearningTopic } from "@/types";

/**
 * Central personal configuration file.
 * Update placeholder values (email, social URLs, location, resume path) here
 * without modifying any UI components.
 */
export const personalInfo: PersonalInfo = {
  name: "Prashik",
  wordmark: "PRASHIK.",
  roleTitle: "Java Full Stack Developer | Software Engineer | Problem Solver",
  roles: [
    "Java Developer",
    "Java Full Stack Developer",
    "Software Engineer",
    "Backend Developer",
    "Full Stack Developer",
  ],
  headlineLead: "Hello there!",
  headlineMain: "Hey, I'm Prashik.",
  headlineSub: "I turn ideas into digital experiences.",
  headlineAccentWords: ["Prashik.", "digital experiences."],
  heroDescription:
    "I'm a developer passionate about building meaningful software, solving problems and transforming ideas into real-world applications.",
  location: "[Your City, India]",
  availability: "Open to Software Developer & Full Stack roles",
  targetCompensation: "₹6–10 LPA",
  email: "prashik@example.com",
  emailIsPlaceholder: true,
  phonePlaceholder: "[+91 XXXXX XXXXX]",
  resumeUrl: "/resume.pdf",
  profileImagePlaceholderLabel: "Drop your portrait at /public/images/profile.jpg",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://your-portfolio-domain.vercel.app",
  aboutHeading: "A little about me.",
  aboutParagraphs: [
    "I'm a Computer Engineering student and developer who enjoys building applications that solve practical problems.",
    "My journey started with Computer Technology and gradually developed into an interest in software engineering, backend development and full-stack application development.",
    "I enjoy exploring new technologies, understanding how systems work and turning ideas into useful products.",
  ],
  aboutHighlights: [
    {
      label: "Education Path",
      value: "Diploma in Computer Technology → B.Tech Computer Engineering",
    },
    {
      label: "Developer Interests",
      value: "Backend APIs, Full-Stack Systems, AI/ML & GIS Applications",
    },
    {
      label: "Current Focus",
      value: "Java, Spring Boot, React, Next.js, Databases & DSA",
    },
    {
      label: "Target Roles",
      value: "Java Full Stack Developer / Software Engineer",
    },
  ],
  learningPhilosophy:
    "Understand the fundamentals deeply, build real projects to test assumptions, and keep refining both architecture and craft with every iteration.",
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/your-github-username",
      handle: "@your-github-username (placeholder)",
      isPlaceholder: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/your-linkedin-profile",
      handle: "in/your-linkedin-profile (placeholder)",
      isPlaceholder: true,
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:prashik@example.com",
      handle: "prashik@example.com (placeholder)",
      isPlaceholder: true,
    },
  ],
  heroAnnotations: {
    topLeft: "Currently building something cool!",
    topRight: "Powered by curiosity.",
    bottom: "Always learning.",
  },
  closingNote: "Designed with curiosity. Built with code.",
};

export const learningTopics: LearningTopic[] = [
  {
    id: "adv-java",
    title: "Advanced Java",
    note: "Streams, concurrency & JVM internals",
    category: "Backend",
    tilt: -2.2,
  },
  {
    id: "spring-boot",
    title: "Spring Boot",
    note: "Clean REST APIs, Security & JPA",
    category: "Framework",
    tilt: 1.8,
  },
  {
    id: "microservices",
    title: "Microservices",
    note: "Service boundaries & resilient APIs",
    category: "Architecture",
    tilt: -1.4,
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    note: "Problem solving & complexity intuition",
    category: "Fundamentals",
    tilt: 2.1,
  },
  {
    id: "system-design",
    title: "System Design",
    note: "Scalable data models & trade-offs",
    category: "Architecture",
    tilt: -1.8,
  },
  {
    id: "full-stack",
    title: "Full Stack Development",
    note: "Connecting rock-solid backends to crisp UIs",
    category: "Craft",
    tilt: 1.5,
  },
];

export const navLinks = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Skills", href: "/#skills", sectionId: "skills" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
] as const;
