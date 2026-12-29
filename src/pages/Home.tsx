import React, { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { skillsData } from '../data/skills'
import { projectsData } from '../data/projects'
import { blogData } from '../data/blog'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ArrowRight, FileText, Send, Star, Layers, Cpu, Code2, 
  Database, GitBranch, Shield, Award, 
  ExternalLink, CheckCircle2, 
  GitCommit, FileCode, CheckCircle, Search, FolderGit
} from 'lucide-react'

export const Home: React.FC = () => {
  const { activeTab, setActiveTab } = useTheme()
  const [searchParams, setSearchParams] = useSearchParams()

  // Sync search parameters e.g., ?tab=projects with context tab state
  useEffect(() => {
    const tabParam = searchParams.get('tab')
    if (tabParam) {
      setActiveTab(tabParam)
    }
  }, [searchParams])

  useEffect(() => {
    setSearchParams({ tab: activeTab }, { replace: true })
  }, [activeTab])

  return (
    <div className="relative w-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="w-full"
        >
          {activeTab === 'overview' && <OverviewTab />}
          {activeTab === 'projects' && <ProjectsTab />}
          {activeTab === 'skills' && <SkillsTab />}
          {activeTab === 'experience' && <ExperienceTab />}
          {activeTab === 'blog' && <BlogTab />}
          {activeTab === 'contact' && <ContactTab />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

// ==========================================
// OVERVIEW / DASHBOARD TAB
// ==========================================
const OverviewTab: React.FC = () => {
  const { setActiveTab } = useTheme()
  const [titleIndex, setTitleIndex] = useState(0)
  const titles = [
    'Python Full Stack Developer',
    'Django Specialist',
    'React Developer',
    'Backend Engineer'
  ]

  // Typing titles loop
  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex flex-col justify-center items-start border-b border-zinc-900/60 pb-12">
        {/* Animated Radial Spotlight behind text */}
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-purple-600/10 blur-3xl -z-10 animate-pulse" />
        
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-xs font-mono text-cyan-400"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>ANSIYAOS KERNEL INITIALIZED</span>
          </motion.div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold font-display tracking-tight text-white leading-tight">
            Hi, My name is <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-indigo-400 to-cyan-400 font-extrabold">
              ANSIYA KH
            </span>
          </h1>

          <h2 className="text-xl sm:text-3xl font-mono text-zinc-400 h-12 flex items-center">
            &gt; {titles[titleIndex]}
          </h2>

          <p className="max-w-xl text-sm sm:text-base text-zinc-400 leading-relaxed font-sans pt-2">
            I engineer scalable backend systems and elegant user experiences that solve real-world problems. Specialized in robust Python/Django REST frameworks, secure APIs, and responsive React applications.
          </p>

          <div className="flex flex-wrap gap-4 pt-6">
            <button
              onClick={() => setActiveTab('projects')}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-purple-600 text-white font-semibold shadow-lg shadow-purple-500/20 hover:bg-purple-700 transition-all cursor-pointer"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className="flex items-center gap-2 px-5 py-3 rounded-xl border border-zinc-800 bg-zinc-900/40 text-zinc-300 font-semibold hover:border-zinc-700 transition-all cursor-pointer"
            >
              <span>Let's Connect</span>
            </button>
            <a
              href={`${import.meta.env.BASE_URL}Ansiya_K_H_CV.pdf`}
              download
              className="flex items-center gap-2 px-5 py-3 rounded-xl border border-zinc-800/80 bg-zinc-950/20 text-zinc-400 hover:text-zinc-200 transition-all font-mono text-xs"
            >
              <FileText className="w-4 h-4" />
              <span>Download Resume.pdf</span>
            </a>
          </div>
        </div>
      </section>

      {/* Grid: Stat Counters */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Full-stack Products', val: '2', icon: GitCommit, color: 'text-purple-400' },
          { label: 'Backend Tests (DocuMind)', val: '17', icon: Star, color: 'text-cyan-400' },
          { label: 'Developer Roles', val: '3', icon: Cpu, color: 'text-pink-400' },
          { label: 'Certifications', val: '3', icon: FileCode, color: 'text-emerald-400' },
        ].map((stat, idx) => (
          <div key={idx} className="glass-panel p-5 rounded-2xl flex flex-col justify-between h-32 relative group overflow-hidden">
            <div className="absolute -right-2 -bottom-2 opacity-5 text-zinc-500 group-hover:scale-110 transition-transform duration-300">
              <stat.icon className="w-20 h-20" />
            </div>
            <div className="flex justify-between items-start">
              <span className="text-xs font-mono text-zinc-500">{stat.label}</span>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </div>
            <div className="text-3xl font-bold font-display text-white">{stat.val}</div>
          </div>
        ))}
      </section>

      {/* Professional Story timeline */}
      <section className="space-y-6">
        <h3 className="text-2xl font-bold font-display text-white">Professional Journey</h3>
        <div className="relative border-l border-zinc-800 ml-4 pl-8 space-y-8">
          {[
            { tag: 'Career', title: 'Python Developer', date: 'Nov 2025 - Dec 2025', desc: 'Built backend features, maintained a US-based client application and integrated Stripe payments.' },
            { tag: 'Career', title: 'Freelance Full Stack Developer', date: 'Dec 2024 - Feb 2025', desc: 'Guided two final-year student teams through Python and Django full-stack projects.' },
            { tag: 'Career', title: 'Web Application Developer (Contract)', date: 'Aug 2024 - Nov 2024', desc: 'Developed and maintained Django features and REST APIs with frontend integration and testing.' },
            { tag: 'Education', title: 'B.Voc Software Development', date: '2020 - 2023', desc: 'Calicut University, Carmel College, Mala.' },
          ].map((item, idx) => (
            <div key={idx} className="relative group">
              {/* Dot indicator */}
              <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-zinc-950 border border-zinc-800 flex items-center justify-center group-hover:border-purple-500 transition-colors">
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-700 group-hover:bg-purple-500 transition-colors" />
              </div>
              <div className="glass-panel p-5 rounded-2xl space-y-2 hover:border-zinc-700/60 transition-all">
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <span className="text-[10px] font-mono uppercase bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded-full border border-purple-500/20">{item.tag}</span>
                  <span className="text-xs font-mono text-zinc-500">{item.date}</span>
                </div>
                <h4 className="font-bold text-white text-base">{item.title}</h4>
                <p className="text-sm text-zinc-400 leading-relaxed font-sans">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services offered grid */}
      <section className="space-y-6">
        <h3 className="text-2xl font-bold font-display text-white">Services Rendered</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'Full Stack Development', desc: 'Complete end-to-end design, implementation, and deployment of interactive client applications with secure relational database backends.', icon: Layers },
            { title: 'Backend REST APIs', desc: 'Hardened, rate-limited, and pre-fetched Django REST API designs fully documented with OpenAPI/Swagger guidelines.', icon: Cpu },
            { title: 'Modern Frontend', desc: 'Highly animated, glassmorphic, mobile-first interfaces in Vite React and Tailwind CSS matching modern designer guidelines.', icon: Code2 },
            { title: 'Database Optimization', desc: 'PostgreSQL data modelling, migrations and pgvector semantic search.', icon: Database },
            { title: 'Payments', desc: 'Stripe integration and third-party API integration.', icon: GitBranch },
            { title: 'Security & Auth', desc: 'JWT authentication and role-based access control.', icon: Shield },
          ].map((serv, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-2xl space-y-4 hover:border-purple-500/30 transition-all group">
              <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl w-fit group-hover:bg-purple-600 group-hover:text-white transition-colors">
                <serv.icon className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-white text-lg">{serv.title}</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">{serv.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Hire Me cards */}
      <section className="space-y-6">
        <h3 className="text-2xl font-bold font-display text-white">Core Strengths</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: 'Clean Architecture', desc: 'I prioritize clean, modular code with decoupling, reusable custom hooks, and strict folder isolation.' },
            { title: 'Fast Adaptation', desc: 'I pick up new tools and developer packages in days, keeping up-to-date with active framework improvements.' },
            { title: 'Responsive Design', desc: 'I construct interfaces that automatically adjust layouts cleanly across mobile, tablet, and widescreen monitors.' },
            { title: 'Problem Solving', desc: 'I approach bugs methodically, utilizing log traces, database queries context, and telemetry analyzers.' },
          ].map((item, idx) => (
            <div key={idx} className="glass-panel p-5 rounded-2xl space-y-2 border border-zinc-800 bg-zinc-950/20">
              <h4 className="font-bold text-white text-sm">{item.title}</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications timeline */}
      <section className="space-y-6">
        <h3 className="text-2xl font-bold font-display text-white">Certifications</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'Certified Web Developer', issuer: 'Python Django', date: '-', status: 'Certified' },
            { title: 'NACTET Certification', issuer: 'NACTET', date: '-', status: 'Certified' },
            { title: 'Python Internship', issuer: 'LCC Computer Education, Kochi', date: '2023', status: 'Certified' },

          ].map((cert, idx) => (
            <div key={idx} className="glass-panel p-5 rounded-2xl flex flex-col justify-between h-40 border border-zinc-800">
              <div className="space-y-1">
                <Award className="w-5 h-5 text-cyan-400" />
                <h4 className="font-bold text-white text-sm pt-2">{cert.title}</h4>
                <p className="text-xs text-zinc-500">{cert.issuer}</p>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-zinc-900/60 mt-auto">
                <span className="text-[10px] font-mono text-zinc-500">{cert.date}</span>
                <span className="text-[10px] font-mono flex items-center gap-1 text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3" />
                  {cert.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="space-y-6">
        <h3 className="text-2xl font-bold font-display text-white">Client Feedback</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { quote: "Ansiya delivered our fragrance boutique on schedule. Her attention to database performance and Stripe API integrations is highly professional.", author: "Product Owner, Luxury Fragrance Client" },
            { quote: "Ansiya behaves like a senior backend developer. She resolved our database bottlenecks, resulting in much faster application response times.", author: "Technical Lead, Collaboration Project" }
          ].map((test, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-2xl space-y-4 border border-zinc-800 bg-zinc-950/40 relative">
              <span className="absolute top-4 right-6 text-6xl text-purple-500/10 font-serif leading-none select-none">“</span>
              <p className="text-sm text-zinc-300 italic leading-relaxed font-sans">{test.quote}</p>
              <div className="text-xs text-zinc-500 font-mono pt-2">— {test.author}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

// ==========================================
// PROJECTS SHOWCASE TAB
// ==========================================
const ProjectsTab: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Frontend' | 'Backend' | 'Full Stack' | 'Python' | 'React' | 'Django' | 'REST API'>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const categories: ('All' | 'Frontend' | 'Backend' | 'Full Stack' | 'Python' | 'React' | 'Django' | 'REST API')[] = [
    'All', 'Full Stack', 'Backend', 'Frontend', 'Python', 'React', 'Django', 'REST API'
  ]

  const filteredProjects = projectsData.filter(proj => {
    const matchesCategory = filter === 'All' || proj.category.includes(filter as any)
    const matchesSearch = proj.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          proj.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          proj.techStack.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-zinc-900 pb-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-bold font-display text-white">Project Case Studies</h2>
          <p className="text-xs text-zinc-400 font-mono mt-1">Classified code dossiers & performance audits</p>
        </div>

        {/* Project search bar */}
        <div className="relative w-full max-w-sm">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl py-2 pl-9 pr-4 text-sm text-zinc-200 outline-none focus:border-purple-500/60"
            placeholder="Search projects by stack or keyword..."
          />
        </div>
      </div>

      {/* Filter dock */}
      <div className="flex flex-wrap gap-2 pb-2 overflow-x-auto no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-lg font-mono text-[10px] border transition-all cursor-pointer ${
              filter === cat
                ? 'bg-purple-600 border-purple-500 text-white font-bold'
                : 'bg-zinc-900/30 border-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((p) => (
          <div 
            key={p.id} 
            className="glass-panel rounded-2xl overflow-hidden border border-zinc-800 flex flex-col h-[400px] hover:-translate-y-1.5 transition-all duration-300 group"
          >
            {/* Visual Header Placeholder (Cyber Gradient) */}
            <div className="w-full h-36 bg-gradient-to-tr from-zinc-900 via-purple-900/40 to-cyan-900/30 flex items-center justify-center p-6 border-b border-zinc-900/60 relative overflow-hidden">
              <div className="absolute inset-0 grid-bg opacity-20" />
              <div className="text-white font-display font-bold text-center text-lg z-10 leading-snug group-hover:scale-105 transition-transform duration-300">
                {p.title}
              </div>
              <div className="absolute top-2 right-2 flex gap-1">
                {p.category.slice(0, 2).map((cat, i) => (
                  <span key={i} className="text-[8px] font-mono uppercase bg-zinc-950/80 text-zinc-400 px-1.5 py-0.5 rounded border border-zinc-800">
                    {cat}
                  </span>
                ))}
              </div>
            </div>

            {/* Project Details */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <p className="text-xs text-zinc-400 leading-relaxed font-sans">{p.shortDescription}</p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {p.techStack.map((tech, i) => (
                    <span key={i} className="text-[9px] font-mono text-cyan-400 bg-cyan-400/5 px-2 py-0.5 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-4 border-t border-zinc-900/60 mt-auto">
                <button
                  onClick={() => navigate(`/project/${p.id}`)}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-purple-600/10 border border-purple-500/20 text-purple-300 text-xs font-semibold hover:bg-purple-600 hover:text-white transition-all cursor-pointer"
                >
                  <span>Case Study</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
                <a
                  href={p.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center p-2 rounded-lg border border-zinc-800 bg-zinc-900/30 text-zinc-400 hover:text-zinc-200 transition-all"
                >
                  <FolderGit className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ==========================================
// SKILLS TAB
// ==========================================
const SkillsTab: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'languages' | 'frontend' | 'backend' | 'databases' | 'tools'>('All')

  const categories = [
    { id: 'All', label: 'ALL SKILLS' },
    { id: 'languages', label: 'LANGUAGES' },
    { id: 'frontend', label: 'FRONTEND STACK' },
    { id: 'backend', label: 'BACKEND CORE' },
    { id: 'databases', label: 'DATABASES' },
    { id: 'tools', label: 'DEVOPS & TOOLS' },
  ]

  const filteredSkills = skillsData.filter(s => activeCategory === 'All' || s.category === activeCategory)

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold font-display text-white">Skills Constellation</h2>
        <p className="text-xs text-zinc-400 font-mono mt-1">Core system technologies and proficiency indexes</p>
      </div>

      {/* Category selector */}
      <div className="flex flex-wrap gap-2 overflow-x-auto no-scrollbar border-b border-zinc-900/60 pb-4">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id as any)}
            className={`px-3.5 py-1.5 rounded-lg font-mono text-[10px] border transition-all cursor-pointer ${
              activeCategory === cat.id
                ? 'bg-cyan-600 border-cyan-500 text-white font-bold'
                : 'bg-zinc-900/30 border-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredSkills.map((skill, idx) => (
          <div key={idx} className="glass-panel p-5 rounded-2xl space-y-4 hover:border-cyan-500/20 transition-all relative group overflow-hidden">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-bold text-white text-base font-display">{skill.name}</h4>
                <span className="text-[9px] font-mono text-zinc-500 uppercase">{skill.category}</span>
              </div>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/20 font-bold">
                {skill.level}
              </span>
            </div>

            {/* Progress bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-mono text-zinc-500">
                <span>PROFICIENCY</span>
                <span>{skill.progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800/40">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.progress}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ==========================================
// WORK EXPERIENCE TAB
// ==========================================
const ExperienceTab: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold font-display text-white">Work Experience</h2>
        <p className="text-xs text-zinc-400 font-mono mt-1">Professional timeline and project track logs</p>
      </div>

      <div className="relative border-l border-zinc-800 ml-4 pl-8 space-y-12">
        {[
          { role: 'Python Developer', company: 'Softreey IT Services, Bangalore', date: 'Nov 2025 - Dec 2025', desc: 'Built backend features, maintained a US-based client application and integrated Stripe payments.', bullets: [] as string[], techs: ['Python', 'Django', 'Stripe'] },
          { role: 'Freelance Full Stack Developer', company: 'Kerala', date: 'Dec 2024 - Feb 2025', desc: 'Guided two final-year student teams through Python and Django full-stack projects.', bullets: [] as string[], techs: ['Python', 'Django', 'REST APIs'] },
          { role: 'Web Application Developer (Contract)', company: 'Grapesgenix Technical Solutions, Thrissur', date: 'Aug 2024 - Nov 2024', desc: 'Developed and maintained Django features and REST APIs with frontend integration and testing.', bullets: [] as string[], techs: ['Django', 'REST APIs', 'Git'] },

        ].map((exp, idx) => (
          <div key={idx} className="relative group">
            {/* Timeline node */}
            <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-zinc-950 border border-zinc-800 flex items-center justify-center group-hover:border-purple-500 transition-colors">
              <div className="w-2.5 h-2.5 rounded-full bg-zinc-700 group-hover:bg-purple-500 transition-colors" />
            </div>

            <div className="glass-panel p-6 rounded-2xl space-y-4 hover:border-zinc-700 transition-all">
              <div className="flex justify-between items-start flex-wrap gap-2">
                <div>
                  <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                  <span className="text-xs text-zinc-500 font-mono">{exp.company}</span>
                </div>
                <span className="text-xs font-mono text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">{exp.date}</span>
              </div>

              <p className="text-sm text-zinc-400 leading-relaxed font-sans">{exp.desc}</p>

              <ul className="space-y-2">
                {exp.bullets.map((bullet, i) => (
                  <li key={i} className="flex gap-2 text-xs text-zinc-400 font-sans">
                    <span className="text-purple-400">▹</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-900/60">
                {exp.techs.map((t, i) => (
                  <span key={i} className="text-[9px] font-mono text-cyan-400 bg-cyan-400/5 px-2.5 py-0.5 rounded">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ==========================================
// BLOG TAB
// ==========================================
export const BlogTab: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const filteredBlog = blogData.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-zinc-900 pb-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-bold font-display text-white">Technical Blog</h2>
          <p className="text-xs text-zinc-400 font-mono mt-1">Deep dives in system design and backend engineering</p>
        </div>

        {/* Search */}
        <div className="relative w-full max-w-sm">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl py-2 pl-9 pr-4 text-sm text-zinc-200 outline-none focus:border-purple-500/60"
            placeholder="Search articles..."
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredBlog.map((post) => (
          <div 
            key={post.id} 
            className="glass-panel p-6 rounded-2xl flex flex-col justify-between h-72 border border-zinc-800 hover:-translate-y-1 transition-all duration-300 group"
          >
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-mono uppercase bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded-full border border-purple-500/20">
                  {post.category}
                </span>
                <span className="text-xs font-mono text-zinc-500">{post.readTime}</span>
              </div>
              <h3 className="text-lg font-bold text-white font-display group-hover:text-purple-400 transition-colors">
                {post.title}
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans line-clamp-3">
                {post.excerpt}
              </p>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-zinc-900/60 mt-auto">
              <span className="text-[10px] font-mono text-zinc-500">{post.publishedAt}</span>
              <button
                onClick={() => navigate(`/blog/${post.id}`)}
                className="flex items-center gap-1 text-xs font-semibold text-purple-400 hover:text-purple-300 cursor-pointer"
              >
                <span>Read Full Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ==========================================
// CONTACT TAB (GLASS FORM)
// ==========================================
export const ContactTab: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormState(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formState.name || !formState.email || !formState.message) {
      alert('Please fill out all required fields.')
      return
    }

    // No mail service is configured, so open a ready-written draft in the visitor's email app
    const body = `${formState.message}\n\n${formState.name} (${formState.email})`
    window.location.href = `mailto:ansiyahussain.dev@gmail.com?subject=${encodeURIComponent(formState.subject || 'Portfolio enquiry')}&body=${encodeURIComponent(body)}`
    setStatus('idle')
  }

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div>
        <h2 className="text-3xl font-bold font-display text-white">Secure Contact Gate</h2>
        <p className="text-xs text-zinc-400 font-mono mt-1">Submit direct transmission logs to the developer backend</p>
      </div>

      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-zinc-800/80 bg-zinc-900/80 backdrop-blur-md relative overflow-hidden">
        {status === 'success' ? (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="py-12 flex flex-col items-center justify-center text-center space-y-4"
          >
            <CheckCircle className="w-16 h-16 text-emerald-400 animate-bounce" />
            <h3 className="text-xl font-bold text-white font-display">Transmission Succeeded</h3>
            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              Your contact details and message payload have been verified and cached. I will review and reply within 12 hours.
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="mt-4 px-4 py-2 rounded-lg bg-zinc-800 text-xs font-mono text-zinc-300 hover:border-zinc-700 transition-all cursor-pointer"
            >
              Send Another Logs
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-500 uppercase">Your Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formState.name}
                  onChange={handleInputChange}
                  required
                  disabled={status === 'loading'}
                  className="w-full bg-zinc-950/60 border border-zinc-800/85 rounded-xl px-4 py-2.5 text-sm text-zinc-200 outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/20"
                  placeholder="Enter name"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-500 uppercase">Your Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleInputChange}
                  required
                  disabled={status === 'loading'}
                  className="w-full bg-zinc-950/60 border border-zinc-800/85 rounded-xl px-4 py-2.5 text-sm text-zinc-200 outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/20"
                  placeholder="name@email.com"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-zinc-500 uppercase">Subject</label>
              <input
                type="text"
                name="subject"
                value={formState.subject}
                onChange={handleInputChange}
                disabled={status === 'loading'}
                className="w-full bg-zinc-950/60 border border-zinc-800/85 rounded-xl px-4 py-2.5 text-sm text-zinc-200 outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/20"
                placeholder="Job offer / project consultation"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-zinc-500 uppercase">Payload Message *</label>
              <textarea
                name="message"
                value={formState.message}
                onChange={handleInputChange}
                required
                rows={5}
                disabled={status === 'loading'}
                className="w-full bg-zinc-950/60 border border-zinc-800/85 rounded-xl px-4 py-2.5 text-sm text-zinc-200 outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/20 resize-none"
                placeholder="Type your message description here..."
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-purple-600 text-white font-semibold shadow-lg shadow-purple-500/20 hover:bg-purple-700 disabled:opacity-50 transition-all cursor-pointer"
            >
              {status === 'loading' ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  <span>Transmitting Payload...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Transmit Logs Payload</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>

      {/* Grid: Secondary contact links */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'EMAIL GATEWAY', val: 'ansiyahussain.dev@gmail.com', href: 'mailto:ansiyahussain.dev@gmail.com' },
          { label: 'PHONE LINK', val: 'Direct Contact', href: 'tel:#' },
          { label: 'GITHUB ACCOUNT', val: 'github.com/AnsiyaHussain', href: 'https://github.com/AnsiyaHussain' },
          { label: 'LINKEDIN ACCOUNT', val: 'linkedin.com/in/ansiya-k-h-9890a32ab', href: 'https://linkedin.com/in/ansiya-k-h-9890a32ab' },
        ].map((gate, idx) => (
          <a
            key={idx}
            href={gate.href}
            target="_blank"
            rel="noreferrer"
            className="glass-panel p-4 rounded-xl flex flex-col justify-between hover:border-purple-500/20 transition-all border border-zinc-800 bg-zinc-950/20 text-left"
          >
            <span className="text-[8px] font-mono text-zinc-500 uppercase">{gate.label}</span>
            <span className="text-xs font-mono font-bold text-white truncate pt-1">{gate.val}</span>
          </a>
        ))}
      </div>
    </div>
  )
}
