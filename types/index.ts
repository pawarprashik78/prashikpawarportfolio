export interface SocialLink {
  id: "github" | "linkedin" | "email";
  label: string;
  href: string;
  handle: string;
  isPlaceholder: boolean;
}

export interface StatItem {
  value: string;
  label: string;
  note?: string;
}

export interface PersonalInfo {
  name: string;
  wordmark: string;
  roleTitle: string;
  roles: string[];
  headlineLead: string;
  headlineMain: string;
  headlineSub: string;
  headlineAccentWords: string[];
  heroDescription: string;
  location: string;
  availability: string;
  targetCompensation: string;
  email: string;
  emailIsPlaceholder: boolean;
  phonePlaceholder: string;
  resumeUrl: string;
  profileImagePlaceholderLabel: string;
  siteUrl: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  aboutHighlights: {
    label: string;
    value: string;
  }[];
  learningPhilosophy: string;
  socials: SocialLink[];
  heroAnnotations: {
    topLeft: string;
    topRight: string;
    bottom: string;
  };
  closingNote: string;
}

export type ProficiencyLevel = "primary" | "familiar" | "exploring";

export type SkillLogoId =
  | "react"
  | "nextjs"
  | "typescript"
  | "javascript"
  | "html5"
  | "css3"
  | "tailwind"
  | "java"
  | "springboot"
  | "restapi"
  | "hibernate"
  | "jdbc"
  | "kafka"
  | "redis"
  | "mysql"
  | "postgresql"
  | "mongodb"
  | "docker"
  | "git"
  | "github"
  | "githubactions"
  | "aws"
  | "postman"
  | "python"
  | "pytorch"
  | "tensorflow"
  | "efficientnet"
  | "qgis"
  | "gismapping";

export interface SkillItem {
  id: string;
  name: string;
  logo: SkillLogoId;
  category: string;
  description: string;
  proficiency: ProficiencyLevel;
  isPrimary?: boolean;
  brandColor: string;
  subgroup?: string;
}

export interface SkillConnection {
  id: string;
  label?: string;
  nodes: string[];
  tone?: "teal" | "ink" | "yellow";
}

export interface SkillCluster {
  id: string;
  number: string;
  title: string;
  annotation: string;
  description: string;
  layoutVariant: "frontend-editorial" | "backend-flow" | "infra-ecosystem" | "ai-spatial";
  skills: SkillItem[];
  connections: SkillConnection[];
  projectLink?: {
    label: string;
    href: string;
  };
}

export interface ArchitectureNode {
  label: string;
  detail: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  categories: string[];
  tagline: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  objectives: string[];
  technologies: string[];
  features: string[];
  architecture: ArchitectureNode[];
  developmentProcess: string[];
  challenges: string[];
  results: string[];
  metrics: ProjectMetric[];
  previewVariant: "gis-tree" | "fairshare" | "ev-finder";
  accentTheme: "teal" | "yellow" | "ink";
  githubUrl: string;
  githubIsPlaceholder: boolean;
  liveDemoUrl?: string;
  liveDemoIsPlaceholder?: boolean;
  status: string;
  yearPlaceholder: string;
  screenshotsNote: string;
}

export interface TimelineEntry {
  id: string;
  type: "education" | "experience" | "milestone";
  period: string;
  title: string;
  organization: string;
  location: string;
  description: string;
  highlights: string[];
  isPlaceholder: boolean;
}

export interface LearningTopic {
  id: string;
  title: string;
  note: string;
  category: string;
  tilt: number;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}
