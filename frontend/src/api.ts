export type Project = {
  id: number | string;
  title: string;
  slug?: string;
  summary: string;
  description: string;
  tech_stack: string[];
  github_url?: string;
  live_url?: string;
  image_url?: string;
  featured?: boolean;
};

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

const fallbackProjects: Project[] = [
  {
    id: 1,
    title: "Cicada Rise",
    summary: "Full-stack e-commerce platform for a women’s fashion brand.",
    description:
      "Built a responsive Django e-commerce platform with product catalog, search, cart, wishlist, authentication, order management, ERP-style admin controls and WhatsApp ordering.",
    tech_stack: ["Python", "Django", "DRF", "PostgreSQL", "JavaScript", "Bootstrap"],
    github_url: "https://github.com/AnsiyaHussain",
    featured: true
  },
  {
    id: 2,
    title: "DocuMind AI",
    summary: "AI-powered document and knowledge management platform.",
    description:
      "A portfolio-grade RAG application for uploading company documents, retrieving relevant knowledge and generating source-aware answers through an AI API.",
    tech_stack: ["Python", "Django", "DRF", "React", "PostgreSQL", "pgvector", "RAG"],
    github_url: "https://github.com/AnsiyaHussain",
    featured: true
  },
  {
    id: 3,
    title: "Hotel Management System",
    summary: "Database-backed hotel management application.",
    description:
      "Django-based application demonstrating REST APIs, PostgreSQL integration and structured backend development.",
    tech_stack: ["Python", "Django", "DRF", "PostgreSQL", "HTML", "CSS"],
    github_url: "https://github.com/AnsiyaHussain"
  }
];

export async function getProjects(): Promise<Project[]> {
  if (!API_BASE) return fallbackProjects;
  try {
    const response = await fetch(`${API_BASE}/api/projects/`);
    if (!response.ok) throw new Error("Unable to load projects");
    return await response.json();
  } catch {
    return fallbackProjects;
  }
}
