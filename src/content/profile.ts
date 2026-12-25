export const profile = {
  name: "Md Aafaque Tabish",
  role: "Full-stack & AI engineer",
  location: "New Delhi, India",
  headline: "I build products end to end, and AI features that are measured before they ship.",
  intro:
    "B.Tech IT graduate, 2026. On the product side: Next.js, NestJS, Fastify, PostgreSQL and Neo4j. On the AI side: local LLMs, RAG and evaluation. Open to SDE, full-stack and AI engineer roles, remote or in Dubai, Delhi NCR, Hyderabad or Bangalore.",
  email: "aafaque.tabish@gmail.com",
  github: "https://github.com/md-aafaque",
  linkedin: "https://www.linkedin.com/in/md-aafaque-tabish",
  site: "https://aafaque.vercel.app",
};

export const experience = [
  {
    company: "HealVance Scribe AI",
    role: "Full-Stack Developer Intern",
    period: "Apr 2025 – Jun 2025",
    place: "Remote",
    caseStudy: "/work/healvance-scribe-ai",
    points: [
      "Built the AI documentation pipeline: consultation audio transcribed with Whisper, prescriptions read with PaddleOCR, and an LLM that drafts a FHIR report for the doctor to verify.",
      "Embedded only doctor-verified reports into Milvus, so the RAG clinical assistant answers from records a doctor has signed off.",
      "Wrote 87% of the Flask + MongoDB backend (22 endpoints): JWT auth for doctors and patients, admin approval of new doctors through a Next.js admin app, and uploads to S3.",
      "Connected the offline-first React + RxDB client to the new backend, so each doctor's patient data loads once and stays in the browser.",
    ],
  },
  {
    company: "Bloom Grapheteria (AksharGameZone)",
    role: "Full-Stack Developer Intern",
    period: "Jan 2025 – Mar 2025",
    place: "Remote",
    points: [
      "Built a Next.js admin panel for bookings, payments and daily operations, plus the customer-facing booking and payment flows.",
      "Implemented role-based access control for privileged administrative actions.",
      "Optimised frontend performance and state management, improving internal workflow efficiency by 15%.",
    ],
  },
];

export const education = {
  school: "Guru Gobind Singh Indraprastha University",
  degree: "B.Tech in Information Technology",
  detail: "CGPA 8.45",
  period: "2022 – 2026",
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "C", "C++", "Java", "Cypher"] },
  { group: "Frontend", items: ["React", "Next.js", "Redux Toolkit", "Zustand", "TanStack Query", "Tailwind CSS", "shadcn/ui", "D3.js", "MapLibre", "Electron"] },
  { group: "Backend", items: ["Node.js", "NestJS", "Fastify", "Express", "Flask", "Prisma", "Zod", "Socket.IO", "Server-Sent Events"] },
  { group: "Data", items: ["PostgreSQL", "Neo4j", "MongoDB", "Redis", "SQLite", "MySQL", "Polars", "GeoPandas"] },
  { group: "AI", items: ["RAG", "Structured outputs", "Tool-using agents", "Guardrails", "LLM evaluation", "llama.cpp", "Ollama", "Whisper", "PaddleOCR"] },
  { group: "Ship & test", items: ["Docker", "GitHub Actions", "Linux", "AWS (S3, Glacier)", "Vercel", "Render", "Cloudflare", "Jest", "Vitest", "Playwright", "pytest"] },
];

export const resumes = [
  { label: "Software engineer", region: "India", href: "/resume/Md_Aafaque_Tabish_Resume_SDE.pdf" },
  { label: "AI engineer", region: "India", href: "/resume/Md_Aafaque_Tabish_Resume_AI.pdf" },
  { label: "Software engineer", region: "UAE", href: "/resume/Md_Aafaque_Tabish_Resume_SDE_UAE.pdf" },
  { label: "AI engineer", region: "UAE", href: "/resume/Md_Aafaque_Tabish_Resume_AI_UAE.pdf" },
];
