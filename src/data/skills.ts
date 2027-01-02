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
  | 'apiintegration'
  | 'react'
  | 'vite'
  | 'responsive'
  | 'postgresql'
  | 'mongodb'
  | 'sqlite'
  | 'sql'
  | 'nosql'
  | 'dbdesign'
  | 'rag'
  | 'semantic'
  | 'vector'
  | 'docintel'
  | 'gemini'
  | 'git'
  | 'github'
  | 'docker'
  | 'postman'
  | 'vscode'
  | 'gunicorn'
  | 'render'
  | 'aws'
  | 'cloud'
  | 'deploy'

export interface SkillItem {
  name: string
  icon: SkillIconKey
  subtitle?: string
  featured?: boolean
}

export interface SkillCategory {
  id: string
  number: string
  title: string
  description: string
  isLearning?: boolean
  items: SkillItem[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    number: '01',
    title: 'Backend Development',
    description: 'Primary engineering focus — designing structured server-side architectures, relational models, and maintainable Python applications.',
    items: [
      { name: 'Python', icon: 'python', subtitle: 'Core backend language', featured: true },
      { name: 'Django', icon: 'django', subtitle: 'Full-stack web framework', featured: true },
      { name: 'Django REST Framework', icon: 'drf' },
      { name: 'Flask', icon: 'flask' },
    ],
  },
  {
    id: 'frontend',
    number: '02',
    title: 'Frontend Development',
    description: 'Building responsive, accessible interfaces connected cleanly to backend APIs.',
    items: [
      { name: 'React', icon: 'react', subtitle: 'UI architecture', featured: true },
      { name: 'TypeScript', icon: 'typescript', subtitle: 'Typed interfaces', featured: true },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'HTML5', icon: 'html' },
      { name: 'CSS3', icon: 'css' },
      { name: 'Vite', icon: 'vite' },
    ],
  },
  {
    id: 'databases',
    number: '03',
    title: 'Database & Data',
    description: 'Relational and document databases with structured schema design and querying.',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'SQLite', icon: 'sqlite' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'SQL', icon: 'sql' },
    ],
  },
  {
    id: 'apis',
    number: '04',
    title: 'APIs & Authentication',
    description: 'Connecting frontends, external services, and protected user workflows.',
    items: [
      { name: 'REST APIs', icon: 'rest' },
      { name: 'JWT Authentication', icon: 'jwt' },
      { name: 'API Integration', icon: 'apiintegration' },
    ],
  },
  {
    id: 'tools',
    number: '05',
    title: 'Development Tools',
    description: 'Daily workflow tools for version control, containerisation, API testing, and hosting.',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Docker', icon: 'docker' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Postman', icon: 'postman' },
      { name: 'Gunicorn', icon: 'gunicorn' },
      { name: 'Render', icon: 'render' },
    ],
  },
  {
    id: 'cloud',
    number: '06',
    title: 'Cloud & Learning',
    description: 'Currently studying AWS concepts to strengthen deployment and hosting skills — not professional AWS experience.',
    isLearning: true,
    items: [
      { name: 'AWS Fundamentals', icon: 'aws' },
      { name: 'Cloud Infrastructure Concepts', icon: 'cloud' },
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
