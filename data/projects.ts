import type { Project } from "@/types";

/**
 * Portfolio projects data.
 * Only verified project details are included. Replace placeholder links, dates,
 * and screenshot notes with your real repository links and assets.
 */
export const projects: Project[] = [
  {
    slug: "gis-tree-age-estimation",
    number: "01",
    title: "GIS-Based Tree Age Estimation and Climate Impact Analysis",
    shortTitle: "Tree Intelligence & GIS",
    category: "AI/ML | GIS | Final Year Project",
    categories: ["AI/ML", "GIS", "Final Year Project"],
    tagline: "EfficientNet-B0 achieving 90.94% accuracy for species identification and spatial analysis.",
    shortDescription:
      "An AI and GIS-based tree intelligence system designed for species identification, tree age estimation and environmental impact assessment.",
    overview:
      "This final year project brings computer vision and geospatial mapping together to support environmental intelligence. Using deep learning with EfficientNet-B0 in PyTorch, the system identifies tree species, supports age estimation workflows, and connects outputs with GIS-based spatial layers in QGIS for climate impact visualization.",
    problemStatement:
      "Manual tree surveys and environmental assessments are time-consuming and difficult to scale across urban and ecological areas. Combining automated visual classification with geospatial analysis enables faster, structured environmental understanding.",
    objectives: [
      "Build a reliable tree species classification pipeline using EfficientNet-B0 in PyTorch.",
      "Support tree age estimation workflows linked to identified tree attributes.",
      "Visualize spatial distribution and climate impact indicators through QGIS and GIS mapping.",
      "Organize findings into an understandable workflow suitable for environmental analysis.",
    ],
    technologies: ["Python", "PyTorch", "EfficientNet-B0", "QGIS", "GIS Mapping"],
    features: [
      "Deep learning species classification powered by EfficientNet-B0.",
      "Achieved 90.94% model accuracy on species identification evaluation.",
      "Tree age estimation workflow connected to species and visual characteristics.",
      "GIS mapping previews for spatial distribution and environmental impact analysis.",
      "Structured documentation for model architecture and spatial data layers.",
    ],
    architecture: [
      {
        label: "Input Layer",
        detail: "Tree image data and spatial reference coordinates prepared for processing.",
      },
      {
        label: "Vision Model",
        detail: "PyTorch EfficientNet-B0 feature extraction and species classification (90.94% accuracy).",
      },
      {
        label: "Estimation Logic",
        detail: "Species-aware tree age estimation and environmental indicator computation.",
      },
      {
        label: "GIS Mapping Layer",
        detail: "Spatial representation and climate impact overlay managed using QGIS.",
      },
    ],
    developmentProcess: [
      "Defined the problem scope combining AI-driven classification with GIS environmental analysis.",
      "Prepared and organized tree image inputs for training and evaluation workflows.",
      "Trained and evaluated an EfficientNet-B0 model in PyTorch, reaching 90.94% accuracy.",
      "Integrated spatial mapping concepts in QGIS to contextualize environmental impact.",
      "Documented findings, model metrics, and system workflow as a final year project.",
    ],
    challenges: [
      "Balancing classification accuracy with efficient model architecture using EfficientNet-B0.",
      "Bridging machine learning outputs cleanly with spatial GIS mapping workflows.",
      "Ensuring visual outputs stay interpretable for environmental analysis.",
    ],
    results: [
      "EfficientNet-B0 species identification model achieved 90.94% accuracy.",
      "Demonstrated a unified AI/ML + GIS pipeline for tree age estimation and climate impact analysis.",
    ],
    metrics: [
      { label: "Model Accuracy", value: "90.94%" },
      { label: "Backbone", value: "EfficientNet-B0" },
      { label: "GIS Platform", value: "QGIS" },
    ],
    previewVariant: "gis-tree",
    accentTheme: "teal",
    githubUrl: "https://github.com/your-github-username/gis-tree-age-estimation",
    githubIsPlaceholder: true,
    status: "Final Year Project",
    yearPlaceholder: "[Add Year]",
    screenshotsNote:
      "Replace the vector architecture & GIS preview with actual QGIS map exports and model evaluation plots placed in /public/images/projects/.",
  },
  {
    slug: "fairshare-plus-plus",
    number: "02",
    title: "FairShare++",
    shortTitle: "FairShare++",
    category: "Full Stack Development | FinTech",
    categories: ["Full Stack Development", "FinTech"],
    tagline: "Transparent expense sharing and financial settlements powered by Spring Boot & Next.js.",
    shortDescription:
      "A full-stack expense-sharing application designed to simplify expense management and transparent financial settlements between users.",
    overview:
      "FairShare++ is a full-stack expense-sharing application built to take the friction and confusion out of shared costs. Designed around a Java and Spring Boot backend API paired with a React/Next.js frontend and MySQL persistence, it focuses on clear expense tracking and transparent settlement logic between participants.",
    problemStatement:
      "Managing shared expenses across groups often leads to messy spreadsheets, unclear balances, and awkward follow-ups. Users need a clean system that records expenses accurately and keeps financial settlements transparent.",
    objectives: [
      "Design a maintainable REST API backend using Java and Spring Boot.",
      "Model users, shared expenses, and settlement records cleanly in MySQL.",
      "Build a responsive, intuitive interface in React and Next.js for everyday expense tracking.",
      "Provide clear visibility into who owes whom for transparent settlements.",
    ],
    technologies: ["Java", "Spring Boot", "React", "Next.js", "MySQL", "REST APIs"],
    features: [
      "Full-stack expense tracking workflow connecting Next.js UI with Spring Boot REST APIs.",
      "Relational MySQL database schema for structured expense and participant records.",
      "Transparent balance summary and settlement overview concept.",
      "Clean separation between API layer, business logic, and frontend presentation.",
    ],
    architecture: [
      {
        label: "Frontend UI",
        detail: "React and Next.js application providing responsive expense views and forms.",
      },
      {
        label: "REST API Layer",
        detail: "Java & Spring Boot controllers handling validation, requests and JSON responses.",
      },
      {
        label: "Service Layer",
        detail: "Core expense splitting and settlement calculation logic.",
      },
      {
        label: "Database",
        detail: "MySQL relational storage for users, expenses, splits and settlement history.",
      },
    ],
    developmentProcess: [
      "Scoped core expense-sharing workflows and user settlement journeys.",
      "Designed relational MySQL tables to represent expenses and participant balances.",
      "Implemented Spring Boot backend endpoints structured around REST principles.",
      "Built the React/Next.js frontend to present dashboards and expense entry cleanly.",
    ],
    challenges: [
      "Keeping expense splitting and balance representation transparent and easy to audit.",
      "Coordinating clean API contracts between the Spring Boot backend and Next.js frontend.",
      "Designing a relational schema that stays flexible for multi-user expense records.",
    ],
    results: [
      "Delivered a structured full-stack FinTech application architecture using Java, Spring Boot, React/Next.js and MySQL.",
      "Add verified live user/test metrics here once deployed.",
    ],
    metrics: [
      { label: "Backend", value: "Spring Boot" },
      { label: "Frontend", value: "React / Next.js" },
      { label: "Database", value: "MySQL" },
    ],
    previewVariant: "fairshare",
    accentTheme: "yellow",
    githubUrl: "https://github.com/your-github-username/fairshare-plus-plus",
    githubIsPlaceholder: true,
    liveDemoUrl: undefined,
    liveDemoIsPlaceholder: true,
    status: "Full Stack Project",
    yearPlaceholder: "[Add Year]",
    screenshotsNote:
      "Replace the vector dashboard preview with actual FairShare++ UI screenshots, ERD diagram, or Postman API docs in /public/images/projects/.",
  },
  {
    slug: "ev-charging-station-finder",
    number: "03",
    title: "EV Charging Station Finder",
    shortTitle: "EV Station Finder",
    category: "Web Development",
    categories: ["Web Development"],
    tagline: "Helping electric vehicle drivers discover charging stations through a clean web interface.",
    shortDescription:
      "A web application designed to help users discover electric vehicle charging stations.",
    overview:
      "EV Charging Station Finder is a web application focused on helping electric vehicle owners locate charging stations efficiently. Built with Java, HTML, CSS, JavaScript and MySQL, it emphasizes straightforward discovery workflows, structured station records, and clean web usability.",
    problemStatement:
      "As EV adoption grows, drivers frequently need a quick and straightforward way to look up available charging stations without navigating cluttered interfaces.",
    objectives: [
      "Provide a clean web interface for discovering electric vehicle charging stations.",
      "Store and query charging station details reliably using MySQL.",
      "Connect frontend interactions with a structured Java backend.",
    ],
    technologies: ["Java", "HTML", "CSS", "JavaScript", "MySQL"],
    features: [
      "Web interface built for browsing and discovering EV charging stations.",
      "Structured charging station data storage powered by MySQL.",
      "Java backend handling station queries and server-side processing.",
      "Responsive layout designed with semantic HTML, CSS and JavaScript.",
    ],
    architecture: [
      {
        label: "Web Client",
        detail: "HTML, CSS and JavaScript interface for searching and viewing stations.",
      },
      {
        label: "Java Backend",
        detail: "Request handling and query logic connecting UI views to station data.",
      },
      {
        label: "Data Layer",
        detail: "MySQL database holding charging station records and attributes.",
      },
    ],
    developmentProcess: [
      "Outlined the core discovery experience needed by EV drivers looking for stations.",
      "Structured MySQL tables to keep charging station details organized.",
      "Connected frontend search and listing views to the Java backend.",
      "Refined layout clarity for easy scanning on desktop and mobile screens.",
    ],
    challenges: [
      "Presenting station details cleanly so drivers can scan key information quickly.",
      "Maintaining simple, reliable data flow between Java, MySQL and vanilla web technologies.",
    ],
    results: [
      "Created a focused EV charging station discovery web application using Java, HTML, CSS, JavaScript and MySQL.",
      "Update this section with deployment or dataset details when ready.",
    ],
    metrics: [
      { label: "Backend", value: "Java" },
      { label: "Frontend", value: "HTML / CSS / JS" },
      { label: "Database", value: "MySQL" },
    ],
    previewVariant: "ev-finder",
    accentTheme: "ink",
    githubUrl: "https://github.com/your-github-username/ev-charging-station-finder",
    githubIsPlaceholder: true,
    status: "Web Application",
    yearPlaceholder: "[Add Year]",
    screenshotsNote:
      "Confirm final tech stack used and add real screenshots of the EV Charging Station Finder UI in /public/images/projects/.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
