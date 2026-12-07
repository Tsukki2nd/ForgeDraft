// ============================================================
//  ForgeDraft Solutions — Centralized Site Content & Data
// ============================================================

export type Img = {
  src?: string;
  alt?: string;
  caption?: string;
};

export type Project = {
  title: string;
  outcome: string;
  tags: string[];
  category: string;
  year: string;
  image?: string;
  href?: string;
};

export type ServicePillar = {
  company: string;   // Service Division Title
  role: string;      // Core Specialization Subtitle
  dates: string;     // Turnaround / Engagement Model
  type: string;      // Pillar Tag
  summary: string;
  bullets: string[];
  tags: string[];
  images: Img[];
};

export const site = {
  name: "ForgeDraft Solutions",
  title: "Digital Engineering, CAD & Media Studio",
  description:
    "ForgeDraft Solutions delivers custom web & app development, workflow automation, AutoCAD technical drafting, academic writing solutions, and professional video editing.",

  available: true,
  availableText: "Accepting new client projects",

  headlineStart: "Engineering systems, technical drafts, and ",
  headlineHighlight: "digital media.",
  intro:
    "ForgeDraft Solutions is a multidisciplinary technology and production studio. We build custom web and mobile applications, automate repetitive operations, draft precision AutoCAD layouts, structure academic research, and produce high-impact video edits.",

  stack: [
    "Next.js & React",
    "AutoCAD 2D/3D Drafting",
    "n8n Workflow Automation",
    "Academic Research & Formatting",
    "Premiere Pro & After Effects",
    "Android & Chrome Extensions",
    "IT & Network Architecture",
  ],

  email: "work.jrtalatala@gmail.com",
  city: "Cavite, Philippines",
  profileUrl: "/#services",

  socials: [
    { label: "GitHub", href: "https://github.com/Tsukki2nd" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/john-rogelio-talatala-7362a7116/" },
  ],
};

export const stats = [
  { value: 5, suffix: "", label: "Specialized Studio Divisions Under One Roof" },
  { value: 15, suffix: "+", label: "Custom Apps, Extensions & Automated Pipelines" },
  { value: 100, suffix: "%", label: "Tailored End-to-End Client Delivery" },
];

export const projects: Project[] = [
  {
    title: "Talkstation Class Hub",
    outcome:
      "Custom Manifest V3 Chrome extension and Google Apps Script pipeline that scans live LMS class schedules, audits local NAS video folders, and syncs verified counts to Google Sheets with automated discrepancy alerts.",
    tags: ["Chrome Extensions API", "Manifest V3", "Apps Script", "NAS Auditing"],
    category: "Web & Automation",
    year: "2026",
    image: "/images/tshub.png",
  },
  {
    title: "Multi-Branch Facility & CAD Layout Buildout",
    outcome:
      "End-to-end spatial planning, electrical schematics, structured network cabling layouts, and workstation deployment for a multi-room commercial facility buildout.",
    tags: ["AutoCAD Drafting", "Electrical & Network Plans", "Space Planning", "Infrastructure"],
    category: "AutoCAD & Infrastructure",
    year: "2025",
    image: "/images/cons1.jpg",
  },
  {
    title: "AI Applicant Tracking & Screening Pipeline",
    outcome:
      "Automated n8n recruitment engine that ingests PDF resumes via IMAP, archives files to Google Drive, classifies applicants using AI agents, scores against job descriptions, and logs results to Google Sheets.",
    tags: ["n8n", "AI Classification", "Google Workspace", "HR Automation"],
    category: "Web & Automation",
    year: "2026",
    image: "/images/n8n.png",
  },
  {
    title: "Biometric Attendance & Payroll Engine",
    outcome:
      "Automated payroll processing workflow in n8n that parses raw biometric Excel exports, cross-references employee schedules, flags late/undertime infractions, and generates compiled monthly reports.",
    tags: ["n8n", "JavaScript", "Google Sheets API", "Payroll Automation"],
    category: "Web & Automation",
    year: "2026",
    image: "/images/attendance.png",
  },
  {
    title: "TS Launcher Monitor",
    outcome:
      "Lightweight companion browser utility for automated workstation onboarding, connection diagnostics, and real-time version verification across distributed staff terminals.",
    tags: ["JavaScript", "HTML/CSS", "Chrome Extensions API"],
    category: "Web & Automation",
    year: "2026",
    image: "/images/tslauncher.png",
  },
  {
    title: "Enterprise Network & Redundant NAS Architecture",
    outcome:
      "Structured LAN topology, role-based access control (RBAC), and automated file-system auditing designed for zero-downtime team collaboration and disaster recovery.",
    tags: ["AutoCAD Schematics", "Network Architecture", "SMB Storage", "Security"],
    category: "AutoCAD & Infrastructure",
    year: "2025",
    image: "/images/cons2.jpg",
  },
  {
    title: "Housekeeping Aid Mobile Learning App",
    outcome:
      "Gamified Android mobile learning platform featuring progressive lesson unlocking, interactive mini-games, and timed competency assessments backed by Firebase and SQLite.",
    tags: ["Android SDK", "Java", "SQLite", "Firebase", "UI/UX"],
    category: "Web & Automation",
    year: "2025",
  },
  {
    title: "Thesis, Capstone & Technical Documentation Suite",
    outcome:
      "Comprehensive academic structuring, literature synthesis, methodology refinement, statistical table formatting, and publication-ready layout for undergraduate and graduate research papers.",
    tags: ["Academic Writing", "Research Structuring", "APA / IEEE Formatting", "Data Synthesis"],
    category: "Academic Solutions",
    year: "2026",
  },
  {
    title: "Multi-Brand Promotional Video & Motion Package",
    outcome:
      "High-retention promotional reels, brand outro animations, corporate explainers, and social-first video campaigns produced across 12 subsidiary brands.",
    tags: ["Video Editing", "Motion Graphics", "Color Grading", "Social Campaigns"],
    category: "Video Editing",
    year: "2025",
  },
];

export const services: ServicePillar[] = [
  {
    company: "Custom Software Development",
    role: "Web, App, and tools Developments",
    dates: "Full-Stack Delivery",
    type: "Core Division 01",
    summary:
      "We design and develop responsive digital solutions, custom applications, and purpose-built software tools that streamline operations, solve business challenges, and eliminate repetitive tasks.",
    bullets: [
      "Web-Based Solutions: Development of responsive websites, interactive web applications, client portals, and internal management systems tailored to specific business requirements.",
      "Custom Software & Tools: Development of purpose-built software programs, browser-based tools, extensions, and standalone applications designed to automate processes, extend existing capabilities, and improve operational efficiency.",
      "Application Development: Creation of user-friendly desktop and mobile applications with intuitive interfaces, practical functionality, and reliable data management to support different operational needs.",
    ],
    tags: ["JavaScript", "TypeScript", "React", "Next.js", "Vue.js", "Node.js", "PHP", "Python", "HTML5", "CSS3", "Tailwind CSS", "API Integration", "Firebase", "SQL", "SQLite", "Browser Extensions", "UI/UX Design", "Third-Party Integrations", "Custom Software"],
    images: [
      { src: "/images/tshub.png", caption: "Talkstation Class Hub Extension" },
      { src: "/images/tslauncher.png", caption: "Workstation Monitor Utility" },
    ],
  },
  {
    company: "AutoCAD & Technical Drafting",
    role: "2D Floor Plans, Electrical & Network Schematics",
    dates: "Precision CAD Delivery",
    type: "Core Division 02",
    summary:
      "Accurate 2D architectural layouts, workspace space planning, electrical load diagrams, and structured network cabling blueprints ready for contractors and stakeholders.",
    bullets: [
      "Commercial office and residential floor plans with scaled furniture, cubicle, and partition layouts.",
      "Electrical wiring plans, lighting circuits, outlet mapping, and structured LAN/server rack schematics.",
      "As-built revisions, PDF-to-DWG conversions, and presentation-ready plotting sheets.",
    ],
    tags: ["AutoCAD", "2D Floor Plans", "Electrical Layouts", "Network Schematics", "Space Planning"],
    images: [
      { src: "/images/cons1.jpg", caption: "Commercial Facility Layout Execution" },
      { src: "/images/cons2.jpg", caption: "Structured Network & Conduit Routing" },
      { src: "/images/cons3.jpg", caption: "Workstation Cubicle Partitioning" },
    ],
  },
  {
    company: "Workflow Automation & IT Systems",
    role: "Business Process Automation, AI Systems & IT Infrastructure",
    dates: "Systems Integration",
    type: "Core Division 03",
    summary:
      "We design and implement intelligent automation systems and reliable IT infrastructure that connect business processes, streamline operations, reduce manual workloads, and improve organizational efficiency.",
    bullets: [
      "Workflow & Process Automation: Development of interconnected automation workflows that handle data processing, system integrations, notifications, document management, and repetitive administrative operations.",
      "AI-Powered Business Systems: Implementation of intelligent systems for applicant screening, data classification, information processing, attendance monitoring, report generation, and other business operations.",
      "IT Infrastructure & Systems Management: Configuration and management of network environments, centralized storage systems, access controls, data organization, and interconnected workstations to support secure and reliable business operations.",
    ],
    tags: [
  "n8n",
  "Workflow Automation",
  "Business Process Automation",
  "AI Agents",
  "AI-Powered Classification",
  "Google Apps Script",
  "System Integration",
  "Data Processing",
  "Document Automation",
  "HR & Recruitment Automation",
  "Attendance & Payroll Automation",
  "Automated Reporting",
  "NAS & Storage Management",
  "Network Administration",
  "Server Management",
  "Access Control & Security",
  "IT Infrastructure",
  "Data Backup & Recovery"
],
    images: [
      { src: "/images/n8n.png", caption: "AI Resume Screening Pipeline" },
      { src: "/images/attendance.png", caption: "Automated Biometric Payroll Parser" },
    ],
  },
  {
    company: "Academic, Technical & Creative Solutions",
    role: "Research, Documentation, Architectural Drafting & Creative Production",
    dates: "Rapid Turnaround",
    type: "Core Division 04",
    summary:
      "We provide comprehensive academic, technical, architectural, and creative services, transforming research, technical requirements, design concepts, and creative ideas into structured, polished, and professionally presented outputs.",
    bullets: [
      "Academic Writing & Research: Thesis writing and revision, research paper development, research assistance, chapter and section preparation, assignments, essays, case studies, case analysis, spoken word pieces, and other academic writing projects.",
     
      "Strict adherence to APA, IEEE, or institutional style guides, citation auditing, and clarity editing.",
    ],
    tags: [
  "Academic Writing",
  "Thesis Writing & Revision",
  "Research Assistance",
  "Research Paper Development",
  "Academic Editing",
  "Essays & Assignments",
  "Case Studies & Analysis",
  "Spoken Word Writing",
  "Technical Documentation",
  "APA & IEEE Formatting",
],
    images: [
      { caption: "Research & Methodology Structuring" },
      { caption: "Technical SOP & System Documentation" },
    ],
  },
  {
    company: "Video Editing & Brand Media",
    role: "Post-Production, Motion Graphics & Reels",
    dates: "Creative Production",
    type: "Core Division 05",
    summary:
      "Clean, pacing-driven video editing and visual storytelling for brands, educators, creators, and corporate campaigns.",
    bullets: [
      "Promotional videos, corporate explainers, event recaps, and high-retention short-form social reels.",
      "Custom motion graphics, animated lower thirds, branded intros/outros, and dynamic subtitles.",
      "Audio cleanup, color correction, and multi-aspect-ratio exports optimized for web and social platforms.",
    ],
    tags: ["Video Editing", "Motion Graphics", "Short-Form Reels", "Color & Audio", "Brand Assets"],
    images: [
      { caption: "Promotional & Corporate Video Edits" },
      { caption: "Motion Graphics & Brand Intros" },
    ],
  },
];

export const about = {
  bio: "ForgeDraft Solutions was founded on a simple principle: businesses and researchers should not need to coordinate multiple vendors to bring one cohesive project to completion. By bringing software development, workflow automation, AutoCAD technical drafting, academic and research support, and commercial video production together under one studio, we provide an integrated approach to turning complex ideas and requirements into polished, reliable, and production-ready deliverables.",
  skills: [
    "Custom Software Development",
    "Workflow Automation & IT Systems",
    "AutoCAD & Technical Drafting",
    "Academic, Technical & Creative Solutions",
    "Video Editing & Brand Media",
  ],
  logo: "/images/forgedraft-logo.svg",
};
