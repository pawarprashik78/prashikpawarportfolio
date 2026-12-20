import type { TimelineEntry } from "@/types";

/**
 * Education and experience timeline.
 * No fabricated employment history or dates are included.
 * Replace placeholder fields marked with [brackets] with your verified details.
 */
export const educationEntries: TimelineEntry[] = [
  {
    id: "btech-ce",
    type: "education",
    period: "[Start Year – End Year]",
    title: "B.Tech in Computer Engineering",
    organization: "[Your Engineering College / University Name]",
    location: "[City, State]",
    description:
      "Advancing core foundations in software engineering, database systems, algorithms, full-stack web development, and AI/ML & GIS project work.",
    highlights: [
      "Final Year Project: GIS-Based Tree Age Estimation & Climate Impact Analysis (90.94% accuracy with EfficientNet-B0).",
      "Focused on Java Full Stack Development, software engineering fundamentals, and practical system building.",
    ],
    isPlaceholder: true,
  },
  {
    id: "diploma-ct",
    type: "education",
    period: "[Start Year – End Year]",
    title: "Diploma in Computer Technology",
    organization: "[Your Polytechnic / Institute Name]",
    location: "[City, State]",
    description:
      "Built early foundations in programming, computer fundamentals, web technologies, and relational database concepts that sparked a passion for software engineering.",
    highlights: [
      "Developed core grounding in programming logic and software development workflows.",
      "Transitioned naturally into B.Tech Computer Engineering to deepen engineering depth.",
    ],
    isPlaceholder: true,
  },
];

export const experienceEntries: TimelineEntry[] = [
  {
    id: "project-milestone-gis",
    type: "milestone",
    period: "[Final Year]",
    title: "Final Year Project Lead — AI/ML & GIS System",
    organization: "Academic Capstone Project",
    location: "[Campus / Remote]",
    description:
      "Built and evaluated a GIS-based tree intelligence system combining PyTorch EfficientNet-B0 species identification (90.94% accuracy) with QGIS climate impact mapping.",
    highlights: [
      "Engineered computer vision classification pipeline using PyTorch and EfficientNet-B0.",
      "Integrated spatial mapping concepts in QGIS for environmental impact assessment.",
    ],
    isPlaceholder: false,
  },
  {
    id: "internship-placeholder",
    type: "experience",
    period: "[Add Dates — e.g., Summer 2025]",
    title: "[Verified Internship or Experience Title]",
    organization: "[Company / Organization Name]",
    location: "[City / Remote]",
    description:
      "This timeline slot is ready for your verified internship, training, or software engineering experience. Edit /data/experience.ts to display real roles or remove this placeholder.",
    highlights: [
      "[Add verified responsibility or technical contribution]",
      "[Add verified outcome, tool or stack used]",
    ],
    isPlaceholder: true,
  },
];

export const journeyTimeline: TimelineEntry[] = [
  experienceEntries[0]!,
  educationEntries[0]!,
  experienceEntries[1]!,
  educationEntries[1]!,
];
