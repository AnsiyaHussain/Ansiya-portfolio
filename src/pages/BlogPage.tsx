import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { blogData } from '../data/blog'
import type { BlogPost } from '../data/blog'
import { ArrowLeft, BookOpen, Clock, Calendar } from 'lucide-react'

export const BlogPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [post, setPost] = useState<BlogPost | null>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const found = blogData.find((b) => b.id === id)
    if (found) {
      setPost(found)
    } else {
      navigate('/404')
    }
  }, [id, navigate])

  // Track scroll position for reading indicator
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100
        setScrollProgress(progress)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!post) return null

  // A very simple procedural parser to convert markdown block tags to stylized HTML elements
  const renderContent = (markdown: string) => {
    const blocks = markdown.split('\n\n')
    return blocks.map((block, idx) => {
      const trimmed = block.trim()
      if (trimmed.startsWith('###')) {
        return <h3 key={idx} className="text-xl font-bold text-white pt-6 pb-2 font-display">{trimmed.replace('###', '')}</h3>
      }
      if (trimmed.startsWith('##')) {
        return <h2 key={idx} className="text-2xl font-bold text-white pt-8 pb-3 font-display">{trimmed.replace('##', '')}</h2>
      }
      if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
        const lines = trimmed.split('\n')
        return (
          <ul key={idx} className="list-disc list-inside pl-4 py-2 space-y-2">
            {lines.map((line, lIdx) => (
              <li key={lIdx} className="text-sm text-zinc-400 font-sans leading-relaxed">
                {line.replace(/^(\*\s|-\s)/, '')}
              </li>
            ))}
          </ul>
        )
      }
      if (trimmed.startsWith('\`\`\`')) {
        const lines = trimmed.split('\n')
        const codeLines = lines.slice(1, -1).join('\n')
        return (
          <div key={idx} className="rounded-xl border border-zinc-900 bg-black/60 p-4 my-4 font-mono text-xs text-emerald-400 overflow-x-auto no-scrollbar max-h-[300px]">
            <pre><code>{codeLines}</code></pre>
          </div>
        )
      }
      return (
        <p key={idx} className="text-sm sm:text-base text-zinc-400 leading-relaxed font-sans pb-4">
          {trimmed}
        </p>
      )
    })
  }

  return (
    <div className="relative max-w-3xl mx-auto py-4 space-y-8">
      {/* Scroll indicator bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 z-50 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Header back navigation */}
      <div className="flex justify-between items-center border-b border-zinc-900 pb-4">
        <Link
          to="/?tab=blog"
          className="flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO TECHNICAL DATABASE</span>
        </Link>
        <span className="text-[10px] font-mono text-zinc-650">POST REFERENCE: {post.id.toUpperCase()}</span>
      </div>

      {/* Article Header info */}
      <div className="space-y-4">
        <div className="flex items-center gap-4 text-xs font-mono text-zinc-550">
          <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.publishedAt}</span>
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
          <span className="text-[10px] uppercase bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded-full border border-purple-500/20 font-bold">
            {post.category}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold font-display text-white tracking-tight leading-tight">
          {post.title}
        </h1>
      </div>

      {/* Visual article cover placeholder */}
      <div className="w-full h-44 sm:h-64 rounded-2xl bg-gradient-to-tr from-purple-900/10 via-zinc-900/40 to-cyan-900/10 border border-zinc-900 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <BookOpen className="w-12 h-12 text-purple-400 opacity-20 animate-pulse" />
      </div>

      {/* Article Content Body */}
      <article className="prose prose-invert max-w-none">
        {renderContent(post.content)}
      </article>
    </div>
  )
}
