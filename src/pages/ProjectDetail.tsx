import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { projectsData } from '../data/projects'
import type { Project } from '../data/projects'
import { ArrowLeft, FolderGit, Layers, ExternalLink, Code2, Copy, Check } from 'lucide-react'

export const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [project, setProject] = useState<Project | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const found = projectsData.find((p) => p.id === id)
    if (found) {
      setProject(found)
    } else {
      navigate('/404')
    }
  }, [id, navigate])

  const copyCode = () => {
    if (project?.codeSnippet.code) {
      navigator.clipboard.writeText(project.codeSnippet.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (!project) return null

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-4">
      {/* Back button header */}
      <div className="flex justify-between items-center border-b border-zinc-900 pb-4">
        <Link
          to="/#projects"
          className="flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO DOSSIER FILES</span>
        </Link>
        <span className="text-[10px] font-mono text-zinc-650">CASE STUDY ID: {project.id.toUpperCase()}</span>
      </div>

      {/* Case Study Title Header */}
      <div className="space-y-4">
        <h1 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight">
          {project.title}
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
          {project.description}
        </p>

        {/* Project quick specs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
          <div className="glass-panel p-3.5 rounded-xl border border-zinc-800 bg-zinc-950/20">
            <span className="text-[8px] font-mono text-zinc-550 block">TIMELINE</span>
            <span className="text-xs font-bold text-white font-mono">{project.timeline}</span>
          </div>
          <div className="glass-panel p-3.5 rounded-xl border border-zinc-800 bg-zinc-950/20">
            <span className="text-[8px] font-mono text-zinc-550 block">CLASSIFICATION</span>
            <span className="text-xs font-bold text-white font-mono">{project.category[0].toUpperCase()}</span>
          </div>
          <div className="glass-panel p-3.5 rounded-xl border border-zinc-800 bg-zinc-950/20">
            <span className="text-[8px] font-mono text-zinc-550 block">CODE REPOSITORY</span>
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="text-xs font-bold text-purple-400 hover:text-purple-300 font-mono flex items-center gap-1 mt-0.5">
              <span>GitHub Core</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <div className="glass-panel p-3.5 rounded-xl border border-zinc-800 bg-zinc-950/20">
            <span className="text-[8px] font-mono text-zinc-550 block">LIVE ENVIRONMENT</span>
            {project.liveUrl && project.liveUrl !== '#' ? (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-xs font-bold text-cyan-400 hover:text-cyan-300 font-mono flex items-center gap-1 mt-0.5">
                <span>Production Live</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ) : (
              <span className="text-xs font-mono text-zinc-500 mt-0.5 block">Not deployed yet</span>
            )}
          </div>
        </div>
      </div>

      {/* Hero Visual Container */}
      <div className="w-full h-64 sm:h-96 rounded-2xl bg-gradient-to-tr from-purple-900/20 via-zinc-900/60 to-cyan-900/10 border border-zinc-800 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-zinc-950/90" />
        <div className="z-10 text-center space-y-2">
          <FolderGit className="w-16 h-16 text-purple-400 mx-auto animate-pulse" />
          <div className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Architectural Database Sandbox</div>
        </div>
      </div>

      {/* Problem vs. Solution Blocks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-zinc-850 bg-zinc-900/30 space-y-3">
          <h3 className="text-sm font-mono text-red-400 uppercase tracking-wider">▲ Problem Statement</h3>
          <p className="text-sm text-zinc-300 leading-relaxed font-sans">
            {project.problem}
          </p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-zinc-850 bg-zinc-900/30 space-y-3">
          <h3 className="text-sm font-mono text-emerald-400 uppercase tracking-wider">▼ Engineered Solution</h3>
          <p className="text-sm text-zinc-300 leading-relaxed font-sans">
            {project.solution}
          </p>
        </div>
      </div>

      {/* Technical Architecture Block */}
      <section className="glass-panel p-6 rounded-2xl border border-zinc-800 bg-zinc-950/30 space-y-4">
        <h3 className="text-base font-bold font-display text-white flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan-400" />
          <span>System Topology & Architecture Flow</span>
        </h3>
        <p className="text-xs text-zinc-400 leading-relaxed font-sans">
          {project.architecture}
        </p>

        {/* Visual Mock topology diagram */}
        <div className="p-4 rounded-xl border border-zinc-900 bg-black/40 flex flex-wrap items-center justify-around gap-4 font-mono text-[10px] text-center">
          <div className="p-2 border border-purple-500/20 bg-purple-500/5 text-purple-300 rounded">
            Client Browser (React Engine)
          </div>
          <span className="text-zinc-600">➔</span>
          <div className="p-2 border border-cyan-500/20 bg-cyan-500/5 text-cyan-300 rounded">
            API Gateway / Reverse Proxy
          </div>
          <span className="text-zinc-600">➔</span>
          <div className="p-2 border border-indigo-500/20 bg-indigo-500/5 text-indigo-300 rounded">
            Django Web Service (WSGI)
          </div>
          <span className="text-zinc-600">➔</span>
          <div className="flex flex-col gap-2">
            <div className="p-1 border border-pink-500/20 bg-pink-500/5 text-pink-300 rounded">
              Redis Caches
            </div>
            <div className="p-1 border border-emerald-500/20 bg-emerald-500/5 text-emerald-300 rounded">
              PostgreSQL Core
            </div>
          </div>
        </div>
      </section>

      {/* Core Features & Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 glass-panel p-6 rounded-2xl border border-zinc-800 bg-zinc-950/20 space-y-3">
          <h3 className="text-sm font-mono text-zinc-400 uppercase tracking-widest">Core Technical Capabilities</h3>
          <ul className="space-y-2">
            {project.features.map((feat, idx) => (
              <li key={idx} className="flex gap-2 text-xs text-zinc-400 font-sans leading-relaxed">
                <span className="text-purple-400 font-mono">▷</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-zinc-800 bg-zinc-950/20 space-y-4">
          <h3 className="text-sm font-mono text-zinc-400 uppercase tracking-widest">Telemetry Stats</h3>
          <div className="space-y-3">
            {project.performanceMetrics.map((met, idx) => (
              <div key={idx} className="border-b border-zinc-900 pb-2 last:border-0 last:pb-0 flex justify-between items-center">
                <span className="text-[10px] font-mono text-zinc-500 uppercase">{met.label}</span>
                <span className="text-sm font-mono font-bold text-cyan-400 bg-cyan-500/5 px-2 py-0.5 rounded">
                  {met.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Code Snippets */}
      <section className="glass-panel rounded-2xl border border-zinc-800 overflow-hidden bg-zinc-950/40">
        <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-900 bg-zinc-950/80">
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-purple-400" />
            <span className="text-xs font-mono text-zinc-400">{project.codeSnippet.filename}</span>
          </div>
          <button
            onClick={copyCode}
            className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors border border-zinc-900 rounded bg-zinc-900/40 px-2 py-1 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="font-mono text-[10px]">{copied ? 'COPIED' : 'COPY'}</span>
          </button>
        </div>
        <div className="p-4 overflow-x-auto text-xs font-mono no-scrollbar bg-black/80 max-h-[350px]">
          <pre className="text-emerald-400 leading-relaxed">
            <code>{project.codeSnippet.code}</code>
          </pre>
        </div>
      </section>

      {/* Challenges & Lessons Learned */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-zinc-800 bg-zinc-950/20 space-y-2">
          <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Production Obstacles</h4>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">{project.challenges}</p>
        </div>
        <div className="glass-panel p-6 rounded-2xl border border-zinc-800 bg-zinc-950/20 space-y-2">
          <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-widest">Engineering Insights</h4>
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">{project.lessonsLearned}</p>
        </div>
      </div>

      {/* Future Upgrades */}
      <section className="glass-panel p-6 rounded-2xl border border-zinc-800 bg-zinc-950/20 space-y-4">
        <h3 className="text-sm font-mono text-zinc-400 uppercase tracking-widest">Next-Gen Roadmaps</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {project.futureImprovements.map((imp, idx) => (
            <li key={idx} className="flex gap-2 text-xs text-zinc-400 font-sans leading-relaxed">
              <span className="text-cyan-400">⚡</span>
              <span>{imp}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
