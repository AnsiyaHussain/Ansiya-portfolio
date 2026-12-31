export interface Skill {
  name: string
  progress: number
  level: string
  category: 'languages' | 'frontend' | 'backend' | 'databases' | 'tools'
}

export type SkillIconKey =
  | 'python'
  | 'javascript'
  | 'typescript'
  | 'html'
  | 'css'
  | 'django'
  | 'drf'
  | 'flask'
  | 'rest'
  | 'jwt'
  | 'react'
  | 'vite'
  | 'responsive'
  | 'postgresql'
  | 'mongodb'
  | 'sqlite'
  | 'sql'
  | 'dbdesign'
  | 'rag'
  | 'semantic'
  | 'vector'
  | 'docintel'
  | 'gemini'
  | 'git'
  | 'github'
  | 'postman'
  | 'vscode'
  | 'gunicorn'
  | 'aws'
  | 'cloud'
  | 'deploy'

export interface SkillCategory {
  id: string
  title: string
  description: string
  isLearning?: boolean
  items: { name: string; icon: SkillIconKey }[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Core languages used across backend logic, frontend interactivity, and markup.',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'HTML5', icon: 'html' },
      { name: 'CSS3', icon: 'css' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Server-side frameworks, structured APIs, and authenticated application workflows.',
    items: [
      { name: 'Django', icon: 'django' },
      { name: 'Django REST Framework', icon: 'drf' },
      { name: 'Flask', icon: 'flask' },
      { name: 'REST APIs', icon: 'rest' },
      { name: 'JWT Authentication', icon: 'jwt' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Component-driven interfaces focused on clarity, responsiveness, and usability.',
    items: [
      { name: 'React', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Vite', icon: 'vite' },
      { name: 'Responsive UI Development', icon: 'responsive' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational and document data storage with structured schema design.',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'SQLite', icon: 'sqlite' },
      { name: 'SQL', icon: 'sql' },
      { name: 'Database Design', icon: 'dbdesign' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Emerging Technologies',
    description: 'Applied exploration in document search, retrieval pipelines, and LLM integration.',
    items: [
      { name: 'Retrieval-Augmented Generation (RAG)', icon: 'rag' },
      { name: 'Semantic Search', icon: 'semantic' },
      { name: 'Vector Search', icon: 'vector' },
      { name: 'Document Intelligence', icon: 'docintel' },
      { name: 'Gemini API', icon: 'gemini' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    description: 'Version control, API testing, local development, and WSGI server tooling.',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Postman', icon: 'postman' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Gunicorn', icon: 'gunicorn' },
    ],
  },
  {
    id: 'learning',
    title: 'Currently Learning',
    description: 'Ongoing study areas — actively explored, not yet professional experience or certification.',
    isLearning: true,
    items: [
      { name: 'AWS Cloud Fundamentals', icon: 'aws' },
      { name: 'Cloud Infrastructure', icon: 'cloud' },
      { name: 'Application Deployment', icon: 'deploy' },
    ],
  },
]

// Retained for legacy dashboard view compatibility (src/pages/Home.tsx)
export const skillsData: Skill[] = [
  { name: 'Python', progress: 80, level: 'Core', category: 'languages' },
  { name: 'JavaScript', progress: 80, level: 'Core', category: 'languages' },
  { name: 'TypeScript', progress: 80, level: 'Core', category: 'languages' },
  { name: 'HTML5', progress: 80, level: 'Core', category: 'languages' },
  { name: 'CSS3', progress: 80, level: 'Core', category: 'languages' },
  { name: 'React', progress: 80, level: 'Core', category: 'frontend' },
  { name: 'Vite', progress: 80, level: 'Core', category: 'frontend' },
  { name: 'Responsive UI Development', progress: 80, level: 'Core', category: 'frontend' },
  { name: 'Django', progress: 80, level: 'Core', category: 'backend' },
  { name: 'Django REST Framework', progress: 80, level: 'Core', category: 'backend' },
  { name: 'Flask', progress: 80, level: 'Core', category: 'backend' },
  { name: 'REST APIs', progress: 80, level: 'Core', category: 'backend' },
  { name: 'JWT Authentication', progress: 80, level: 'Core', category: 'backend' },
  { name: 'PostgreSQL', progress: 80, level: 'Core', category: 'databases' },
  { name: 'MongoDB', progress: 70, level: 'Core', category: 'databases' },
  { name: 'SQLite', progress: 80, level: 'Core', category: 'databases' },
  { name: 'SQL', progress: 80, level: 'Core', category: 'databases' },
  { name: 'Git', progress: 80, level: 'Core', category: 'tools' },
  { name: 'GitHub', progress: 80, level: 'Core', category: 'tools' },
  { name: 'Postman', progress: 80, level: 'Core', category: 'tools' },
  { name: 'VS Code', progress: 80, level: 'Core', category: 'tools' },
  { name: 'Gunicorn', progress: 80, level: 'Core', category: 'tools' },
]
