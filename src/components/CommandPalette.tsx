import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { projectsData } from '../data/projects'
import { 
  Search, Terminal as TermIcon, Moon, Sun, Volume2, 
  VolumeX, FileText, Mail, ArrowRight, CornerDownLeft 
} from 'lucide-react'

export const CommandPalette: React.FC = () => {
  const { 
    searchOpen, setSearchOpen, toggleTheme, theme, 
    audioEnabled, toggleAudio, setTerminalOpen, setActiveTab 
  } = useTheme()
  
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const paletteRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  // Focus input when opened
  useEffect(() => {
    if (searchOpen) {
      setQuery('')
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [searchOpen])

  // Static command items
  const staticItems = [
    { id: 'nav-overview', title: 'Navigate to Overview', subtitle: 'Show home dashboard widgets', category: 'Navigation', icon: ArrowRight, action: () => { setActiveTab('overview'); navigate('/'); } },
    { id: 'nav-projects', title: 'Navigate to Projects', subtitle: 'Explore case studies & filters', category: 'Navigation', icon: ArrowRight, action: () => { setActiveTab('projects'); navigate('/'); } },
    { id: 'nav-skills', title: 'Navigate to Skills Ecosystem', subtitle: 'Interactive skill constellation', category: 'Navigation', icon: ArrowRight, action: () => { setActiveTab('skills'); navigate('/'); } },
    { id: 'nav-experience', title: 'Navigate to Work Experience', subtitle: 'Career timeline & achievements', category: 'Navigation', icon: ArrowRight, action: () => { setActiveTab('experience'); navigate('/'); } },
    { id: 'nav-blog', title: 'Navigate to Technical Blog', subtitle: 'Engineering & systems design articles', category: 'Navigation', icon: ArrowRight, action: () => { setActiveTab('blog'); navigate('/'); } },
    { id: 'nav-contact', title: 'Navigate to Contact Gate', subtitle: 'Send message via EmailJS', category: 'Navigation', icon: ArrowRight, action: () => { setActiveTab('contact'); navigate('/'); } },
    
    { id: 'action-theme', title: `Switch Theme to ${theme === 'dark' ? 'Light' : 'Dark'}`, subtitle: 'Toggle dark & light presets', category: 'Settings', icon: theme === 'dark' ? Sun : Moon, action: () => toggleTheme() },
    { id: 'action-audio', title: `Toggle Ambient Music: ${audioEnabled ? 'OFF' : 'ON'}`, subtitle: 'Procedural audio pads', category: 'Settings', icon: audioEnabled ? VolumeX : Volume2, action: () => toggleAudio() },
    { id: 'action-terminal', title: 'Open Developer Terminal', subtitle: 'Execute system CLI console', category: 'Shell', icon: TermIcon, action: () => setTerminalOpen(true) },
    { id: 'action-resume', title: 'Download Resume (PDF)', subtitle: 'Acquire credentials dossier', category: 'Dossier', icon: FileText, action: () => window.open(`${import.meta.env.BASE_URL}Ansiya_K_H_CV.pdf`, '_blank', 'noopener,noreferrer') },
    { id: 'action-email', title: 'Copy Email to Clipboard', subtitle: 'ansiyahussain.dev@gmail.com', category: 'Dossier', icon: Mail, action: () => { navigator.clipboard.writeText('ansiyahussain.dev@gmail.com'); alert('Email copied to clipboard!'); } },
  ]

  // Filter items based on query
  const projectItems = projectsData.map(p => ({
    id: `project-${p.id}`,
    title: `View Project: ${p.title}`,
    subtitle: p.shortDescription,
    category: 'Case Studies',
    icon: FileText,
    action: () => navigate(`/project/${p.id}`)
  }))

  const allItems = [...staticItems, ...projectItems]
  
  const filteredItems = allItems.filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  )

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!searchOpen) return

      if (e.key === 'Escape') {
        setSearchOpen(false)
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex(prev => (prev + 1) % filteredItems.length)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length)
      } else if (e.key === 'Enter') {
        e.preventDefault()
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].action()
          setSearchOpen(false)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [searchOpen, selectedIndex, filteredItems])

  // Close when clicking outside modal
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (paletteRef.current && !paletteRef.current.contains(e.target as Node)) {
      setSearchOpen(false)
    }
  }

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleBackdropClick}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 bg-zinc-950/60 backdrop-blur-sm"
        >
          <motion.div
            ref={paletteRef}
            initial={{ scale: 0.97, y: -10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.97, y: -10 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="w-full max-w-[580px] rounded-xl overflow-hidden glass-panel border border-zinc-800/80 bg-zinc-900/90 text-zinc-100 shadow-2xl flex flex-col max-h-[450px]"
          >
            {/* Input Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-800">
              <Search className="w-5 h-5 text-zinc-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => {
                  setQuery(e.target.value)
                  setSelectedIndex(0)
                }}
                className="flex-1 bg-transparent border-none outline-none text-zinc-100 placeholder-zinc-500 font-sans text-base"
                placeholder="Search commands, navigate sections, browse projects..."
              />
              <kbd className="hidden sm:inline-flex items-center h-5 select-none gap-0.5 rounded border border-zinc-700 bg-zinc-800 px-1.5 font-mono text-[10px] font-medium text-zinc-400 opacity-100">
                ESC
              </kbd>
            </div>

            {/* List Results */}
            <div className="flex-1 overflow-y-auto p-2 no-scrollbar">
              {filteredItems.length > 0 ? (
                <div className="space-y-1">
                  {filteredItems.map((item, idx) => {
                    const isSelected = idx === selectedIndex
                    const Icon = item.icon
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          item.action()
                          setSearchOpen(false)
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-all ${
                          isSelected 
                            ? 'bg-purple-600/30 border border-purple-500/20 text-white' 
                            : 'bg-transparent border border-transparent hover:bg-zinc-800/40 text-zinc-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`p-1.5 rounded-md ${isSelected ? 'bg-purple-500/20 text-purple-300' : 'bg-zinc-800 text-zinc-400'}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-medium">{item.title}</div>
                            <div className="text-xs text-zinc-500 line-clamp-1">{item.subtitle}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded-full ${
                            isSelected ? 'bg-purple-500/40 text-purple-200' : 'bg-zinc-800 text-zinc-500'
                          }`}>
                            {item.category}
                          </span>
                          {isSelected && (
                            <CornerDownLeft className="w-3.5 h-3.5 text-zinc-400 animate-pulse" />
                          )}
                        </div>
                      </button>
                    )
                  })}
                </div>
              ) : (
                <div className="py-12 text-center text-zinc-500 text-sm font-sans">
                  No commands found matching "{query}"
                </div>
              )}
            </div>

            {/* Footer tips */}
            <div className="px-4 py-2 border-t border-zinc-800/40 bg-zinc-950/20 flex justify-between items-center text-[10px] font-mono text-zinc-500">
              <div className="flex gap-4">
                <span>↑↓ navigate</span>
                <span>enter select</span>
              </div>
              <span>Ctrl+K to exit</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
