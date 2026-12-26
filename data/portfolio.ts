export interface ProjectItem {
  id: string;
  image: string;
  imageAlt?: string;
  status?: string;
  roadmapUrl?: string;
  nextSteps?: string;
  category: string[];
  badge?: string;
  badgeType?: "winner" | "finalist";
  title: string;
  shortTitle?: string;
  peekTagline?: string;
  metricBadge?: string;
  description: string;
  architectureHighlights?: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  previewUrl?: string;
  apkUrl?: string;
  devfolioUrl?: string;
  featured?: boolean;
  cardGradient?: string;
}

export const incomingExperience = {
  role: "Incoming SDE Intern",
  company: "Barco",
  start: "January 2027",
};

export const experiences = [
  {
    role: "Backend Developer Intern",
    company: "DigiFlute Media Lab",
    type: "Remote",
    duration: "May 2026 – Jul 2026",
    project: "Packspec",
    summary: "A multi-tenant platform where companies manage packaging specifications and track revisions.",
    highlights: [
      "Built 20+ REST endpoints in PHP, designed MongoDB Atlas document schemas and wrote modular middleware in an eight-person Agile team.",
      "Enforced company-level access with JWT and five role tiers. Implemented invitation-based onboarding and subscription quotas.",
      "Designed workflow transitions, revision history and cascading soft-deletes so teams could audit and recover changes.",
    ],
    testing: "I tested the API with Postman collections and PHPUnit suites.",
  },
];

export const projectCategories = ["All", "AI/ML & LLM", "Full-Stack Web", "Mobile & IoT"];

export const projects: ProjectItem[] = [
  {
    id: "sahyatri",
    featured: true,
    image: "/images/yatri.jpeg",
    category: ["AI/ML & LLM", "Mobile & IoT"],
    badge: "1st Place · BitBox 5.0",
    badgeType: "winner",
    title: "SahYatri - Smart Bus Assistant",
    shortTitle: "SahYatri",
    peekTagline: "Bus occupancy and GPS telemetry",
    metricBadge: "Incremental ETL",
    description:
      "A bus occupancy prototype that pairs Raspberry Pi camera capture with YOLO passenger detection and a dashboard for occupancy and GPS readings.",
    architectureHighlights: [
      "I built the Node.js ingestion API and PostgreSQL telemetry schema for a four-person team. Monthly partitions organize readings, and a unique camera and timestamp pair filters retries.",
      "I designed a star schema for historical reports. The incremental Python loader revisits recent data to catch late readings and updates matching rows without double counting.",
      "The reporting layer preserves past route assignments and checks freshness, completeness and uniqueness. We prototyped on a single vehicle.",
    ],
    tags: ["PostgreSQL", "Python", "Node.js", "YOLOv5", "Raspberry Pi"],
    githubUrl: "https://github.com/AmanVerma1067/SahYatri",
    previewUrl: "https://www.youtube.com/watch?v=ESh_J48Pc3w&feature=youtu.be",
    devfolioUrl: "https://devfolio.co/projects/sahyatri-3ca7",
    cardGradient: "from-[#03234B] via-[#0B468C] to-[#0176D3]",
  },
  {
    id: "recrutai",
    featured: true,
    image: "/images/interview.png",
    category: ["AI/ML & LLM", "Full-Stack Web"],
    title: "AI-Driven Interview System (RecrutAI)",
    shortTitle: "RecrutAI",
    peekTagline: "Adaptive Gemini prompt-chaining state machine",
    metricBadge: "5 Rubric Axes",
    description:
      "Adaptive interview engine on Gemini 2.5 Flash that scores answers across 5 rubric dimensions to dynamically branch questions with audit logs and fallback guards.",
    architectureHighlights: [
      "Deterministic prompt-chaining state machine branching follow-up depth from live rubric scores.",
      "Timeout guards, structured JSON validation, and fallback templates for production reliability.",
      "Containerized FastAPI + Next.js platform with complete recruiter audit trails.",
    ],
    tags: ["Gemini API", "Next.js", "TypeScript", "FastAPI", "Docker"],
    githubUrl: "https://github.com/Minor-2-0/Recruitai",
    liveUrl: "https://recrut-ai-web29.vercel.app/",
    cardGradient: "from-[#13296B] via-[#2746B5] to-[#3B82F6]",
  },
  {
    id: "nutri-vision",
    featured: true,
    image: "/images/nva.png",
    category: ["AI/ML & LLM", "Full-Stack Web"],
    title: "Nutri-Vision AI",
    shortTitle: "Nutri-Vision AI",
    peekTagline: "ResNet-50 vision + spaCy nutrition inference",
    metricBadge: "PyTorch + USDA",
    description:
      "Multimodal nutrition pipeline combining custom spaCy NER quantity parsing with a fine-tuned PyTorch ResNet-50 food classifier behind a FastAPI microservice.",
    architectureHighlights: [
      "Custom spaCy NER extracting food entities and portions mapped to USDA FoodData Central.",
      "Fine-tuned PyTorch ResNet-50 food classifier versioned cleanly via Git LFS.",
      "FastAPI inference API paired with a clean Next.js frontend.",
    ],
    tags: ["PyTorch", "spaCy", "FastAPI", "ResNet-50", "Next.js"],
    githubUrl: "https://github.com/AmanVerma1067/nva",
    liveUrl: "https://nva-jet.vercel.app/",
    cardGradient: "from-[#023E8A] via-[#0077B6] to-[#00A1E0]",
  },
  {
    id: "chessify",
    featured: true,
    image: "/images/chess.png",
    category: ["AI/ML & LLM", "Full-Stack Web"],
    title: "Chessify AI",
    shortTitle: "Chessify AI",
    peekTagline: "Stockfish ELO 1800 + real-time PvP sockets",
    metricBadge: "WebSocket PvP",
    description:
      "Real-time multiplayer chess platform with a Minimax + Stockfish (ELO 1800) AI opponent, spectator rooms, live chat, board replay, and server-side validation.",
    architectureHighlights: [
      "A Flask service uses an opening book and Stockfish capped at Elo 1800. If the engine is unavailable, it falls back to depth-three Minimax with alpha-beta pruning.",
      "Low-latency Socket.IO rooms with spectator mode, live chat, and full move replay.",
      "Authoritative server-side move validation preventing desyncs.",
    ],
    tags: ["Next.js", "TypeScript", "Flask", "Stockfish", "Socket.IO"],
    githubUrl: "https://github.com/AmanVerma1067/Chessify-WebApp",
    liveUrl: "https://chessify-web-app.vercel.app/",
    previewUrl: "https://www.youtube.com/watch?v=kzqac5qWbYQ",
    cardGradient: "from-[#054033] via-[#0A7557] to-[#10B981]",
  },
  {
    id: "studysync",
    featured: true,
    image: "/images/tt.png",
    category: ["Mobile & IoT"],
    title: "StudySync - TimeTable App",
    shortTitle: "StudySync",
    peekTagline: "Offline-first schedules for JIIT students",
    metricBadge: "v3.0.0 Live",
    description:
      "Cross-platform timetable and academic calendar shipping across Android, iOS, and Web from one Flutter codebase with instant offline-first local caching.",
    architectureHighlights: [
      "Single Flutter codebase across Android, iOS, and Web (3 tagged releases).",
      "Offline-first local cache rendering schedules immediately without network calls.",
      "Backed by MongoDB & Express.js APIs used by students at JIIT.",
    ],
    tags: ["Flutter", "MongoDB", "Express.js", "Offline-First"],
    githubUrl: "https://github.com/AmanVerma1067/StudySync",
    liveUrl: "https://study-sync-orpin.vercel.app/",
    apkUrl: "https://github.com/AmanVerma1067/StudySync/releases/tag/v3.0.0",
    cardGradient: "from-[#2E1A6B] via-[#4C35B8] to-[#6366F1]",
  },
  {
    id: "spendwise",
    image: "/images/spendwise.svg",
    imageAlt: "Conceptual ledger flow. A card payment reduces both cash and debt without creating another expense.",
    category: ["Full-Stack Web"],
    title: "SpendWise",
    status: "In development",
    description:
      "A collaborative personal finance platform that keeps transfers and credit card payments out of spending totals.",
    architectureHighlights: [
      "I built the NestJS ledger to lock user-owned accounts in a consistent order and update both balances in one PostgreSQL transaction. Idempotency keys let clients retry a request safely.",
      "I used integer minor units for calculations and database constraints to enforce transfer rules. A purchase counts as spending once, even after the card bill is paid.",
      "I built CSV preview and import with duplicate checks, plus private document access through time-limited S3 links.",
      "The first two phases also cover rotating refresh sessions, cursor pagination, recurring obligations, budgets and three-bucket planning.",
    ],
    nextSteps:
      "My next phase covers staged imports, reconciliation, quarantine for invalid rows and merchant normalization. Anomaly detection and read-only Gemini insights with pgvector retrieval are planned. The team is working on cloud delivery alongside the existing CI checks.",
    tags: ["NestJS", "PostgreSQL", "Drizzle ORM", "TypeScript", "Next.js", "Zod", "Docker"],
    githubUrl: "https://github.com/AmanVerma1067/spendwise",
    roadmapUrl: "https://github.com/AmanVerma1067/spendwise/tree/main/docs/roadmap",
  },
  {
    id: "vaultdrop",
    image: "/images/vaultdrop.png",
    imageAlt: "Cloud storage interface preview labeled CloudSphere",
    category: ["Full-Stack Web"],
    title: "VaultDrop",
    metricBadge: "Turso Edge DB",
    description:
      "Serverless cloud storage app built with Next.js, Turso (libSQL), Drizzle ORM, NextAuth v5, and Cloudinary media pipelines.",
    tags: ["Next.js", "TypeScript", "Drizzle ORM", "Turso", "Cloudinary"],
    githubUrl: "https://github.com/AmanVerma1067/VaultDrop",
    liveUrl: "https://vault-drop29.vercel.app/",
  },
  {
    id: "shieldchat",
    image: "/images/shieldchat.png",
    category: ["Full-Stack Web"],
    title: "ShieldChat",
    metricBadge: "AES-GCM E2EE",
    description:
      "Real-time chat app with client-side end-to-end encryption via Web Crypto API (AES-GCM), Firebase Realtime DB, and Google OAuth.",
    tags: ["React", "Firebase", "Web Crypto API", "AES-GCM", "Tailwind"],
    githubUrl: "https://github.com/AmanVerma1067/ShieldChat",
    liveUrl: "https://shield-chat29.vercel.app/",
  },
  {
    id: "a1typing",
    image: "/images/a1typing.png",
    category: ["Full-Stack Web"],
    title: "A1 Typing",
    metricBadge: "Live WPM",
    description:
      "Minimalist typing speed and accuracy trainer featuring real-time WPM telemetry and smooth Framer Motion feedback.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/AmanVerma1067/A1Typing",
    liveUrl: "https://a1-typing29-seven.vercel.app/",
  },
  {
    id: "neuromath",
    image: "/images/neuro.png",
    category: ["AI/ML & LLM"],
    title: "NeuroMath",
    metricBadge: "98.6% CNN Acc",
    description:
      "Handwritten math expression solver using a custom PyTorch CNN (98.6% validation accuracy) and OpenCV canvas pipeline.",
    tags: ["PyTorch", "Flask", "OpenCV", "Canvas API"],
    githubUrl: "https://github.com/AmanVerma1067/NeuroMath",
  },
  {
    id: "drivesure",
    image: "/images/drive.png",
    category: ["AI/ML & LLM", "Mobile & IoT"],
    badge: "Finalist · Innovate 3.0",
    badgeType: "finalist",
    title: "DriveSure",
    metricBadge: "0–100 Risk Score",
    description:
      "Pay-As-You-Drive telematics risk scoring engine evaluating live IoT sensor streams via REST API to output real-time safety scores.",
    tags: ["Python", "ML", "IoT Sensors", "REST API"],
    githubUrl: "https://github.com/AmanVerma1067/DriveSureModel",
  },
  {
    id: "student-ml",
    image: "/images/ml.png",
    category: ["AI/ML & LLM"],
    title: "Student Performance ML",
    metricBadge: "Regression",
    description:
      "End-to-end regression pipeline predicting student scores, with Docker packaging and a CI/CD workflow for Azure.",
    tags: ["Python", "Flask", "Docker", "Azure", "Scikit-learn"],
    githubUrl: "https://github.com/AmanVerma1067/Student_Performance-ML-Azure-Deployment",
    // Restore https://student-ml-app.onrender.com when the suspended service is available.
  },
  {
    id: "nutri-text",
    image: "/images/nvat.png",
    category: ["AI/ML & LLM"],
    title: "Nutri-Vision Text Analyzer",
    metricBadge: "spaCy + FastAPI",
    description:
      "NLP analyzer converting natural food descriptions into structured nutrition breakdowns using spaCy NER and USDA API.",
    tags: ["FastAPI", "spaCy", "NLP", "Streamlit", "USDA API"],
    githubUrl: "https://github.com/Nutri-Vision/Model_Text-Voice",
  },
];

export const achievementsList = [
  {
    id: "bitbox",
    featured: true,
    iconKey: "trophy",
    title: "GDG BitBox 5.0",
    result: "1st place",
    description: ["Our four-person team won among ", 50, "+ teams. I led the backend work on SahYatri’s bus telemetry."],
    links: [
      { label: "Devfolio", url: "https://devfolio.co/projects/sahyatri-3ca7", iconKey: "devfolio" },
      { label: "Certificate", url: "https://certificate.givemycertificate.com/c/936fa81e-5d3c-442b-bdab-7ce86bd90304", iconKey: "external" },
    ],
  },
  {
    id: "innovate",
    featured: true,
    iconKey: "award",
    title: "Innovate 3.0",
    result: "Finalist",
    description: ["I reached the national finals in January 2026 with DriveSure, which uses vehicle telemetry to assess driving risk."],
    links: [
      { label: "GitHub", url: "https://github.com/AmanVerma1067/DriveSureModel", iconKey: "external" },
      { label: "Certificate", url: "https://unstop.com/certificate-preview/d0434169-a29e-494f-82ec-b28776b7be17", iconKey: "external" },
    ],
  },
  {
    id: "leetcode",
    featured: true,
    iconKey: "flame",
    title: "LeetCode Knight",
    result: 2094,
    description: ["I solved ", 1000, "+ DSA problems across LeetCode, Codeforces and GeeksforGeeks with a ", 250, "-day streak."],
    links: [{ label: "Codolio", url: "https://codolio.com/profile/aman1067", iconKey: "codolio" }],
  },
  {
    id: "ieee-delcon",
    featured: false,
    iconKey: "book",
    title: "Transit analytics research",
    source: "IEEE DELCON 2026",
    subject: "First-author submission",
    description:
      "My paper on transit occupancy analytics was submitted to IEEE DELCON 2026.",
    links: [{ label: "Repository", url: "https://github.com/AmanVerma1067/SahYatri", iconKey: "external" }],
  },
  {
    id: "jiit",
    featured: false,
    iconKey: "graduation",
    title: "Academic Letter of Appreciation",
    source: "JIIT Noida",
    subject: "Core computing courses",
    description:
      "JIIT Noida recognized my performance in core computing courses.",
    links: [],
  },
  {
    id: "certifications",
    featured: false,
    iconKey: "database",
    title: "Cloud computing and data modeling",
    source: "C-DAC Noida · MongoDB",
    subject: "Cloud infrastructure & data models",
    description: "I studied AWS and virtualization with C-DAC Noida and learned to design document data models with MongoDB.",
    links: [],
  },
  {
    id: "udemy-genai",
    featured: false,
    iconKey: "sparkles",
    title: "Generative AI with LangChain & Hugging Face",
    source: "Udemy · April 2026",
    subject: "Retrieval & AI agents",
    description:
      "The course covered retrieval-augmented generation, vector search, LangChain and coordinating multiple agents with CrewAI.",
    links: [],
  },
  {
    id: "udemy-ml",
    featured: false,
    iconKey: "cpu",
    title: "Data Science, ML, Deep Learning & NLP",
    source: "Udemy · March 2026",
    subject: "Computer vision & language processing",
    description:
      "I studied PyTorch and TensorFlow, convolutional networks including ResNet, and natural language processing.",
    links: [],
  },
] as const;
