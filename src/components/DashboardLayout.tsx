import React, { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { 
  Terminal, Search, LayoutDashboard, Code, FolderGit, 
  Briefcase, BookOpen, Send, Moon, Sun, Volume2, 
  VolumeX, Cpu, Fingerprint, Keyboard, Menu, X 
} from 'lucide-react'

interface DashboardLayoutProps {
  children: React.ReactNode
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { 
    theme, toggleTheme, audioEnabled, toggleAudio, 
    setSearchOpen, setTerminalOpen, activeTab, setActiveTab 
  } = useTheme()
  
  const [currentTime, setCurrentTime] = useState('')
  const [visitorCount, setVisitorCount] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  // Real-time ticking clock
  useEffect(() => {
    const updateTime = () => {
      const date = new Date()
      // format: HH:MM:SS AM/PM
      setCurrentTime(date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }))
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  // Local storage visitor counter
  useEffect(() => {
    const storedVisits = localStorage.getItem('portfolio-visits')
    if (storedVisits) {
      const updated = parseInt(storedVisits) + 1
      localStorage.setItem('portfolio-visits', String(updated))
      setVisitorCount(updated)
    } else {
      const initial = Math.floor(Math.random() * 800) + 1420
      localStorage.setItem('portfolio-visits', String(initial))
      setVisitorCount(initial)
    }
  }, [])

  // Close mobile drawer when navigating
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location, activeTab])

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'projects', label: 'Projects', icon: FolderGit },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'blog', label: 'Blog', icon: BookOpen },
    { id: 'contact', label: 'Contact', icon: Send },
  ]

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId)
    // If not on home page, navigate back to home
    if (location.pathname !== '/') {
      navigate(`/?tab=${tabId}`)
    }
  }

  return (
    <div className={`min-h-screen bg-cyber-bg-dark text-zinc-100 flex flex-col transition-colors duration-300 dark:bg-[#050508] dark:text-zinc-100 light:bg-zinc-50 light:text-zinc-800`}>
      {/* Top Telemetry Header */}
      <header className="sticky top-0 z-40 glass-panel border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" onClick={() => setActiveTab('overview')} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-cyan-400 p-0.5 flex items-center justify-center shadow-lg shadow-purple-500/20">
              <span className="text-white font-mono font-bold text-sm">AK</span>
            </div>
            <div>
              <span className="font-bold font-display tracking-tight text-white">ANSIYA KH</span>
              <span className="hidden sm:inline text-[10px] ml-2 text-zinc-500 font-mono border border-zinc-800 px-1.5 py-0.5 rounded-full uppercase">
                Django Specialist
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Header Actions */}
        <div className="hidden md:flex items-center gap-6">
          {/* Search bar button */}
          <button 
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 text-xs font-mono text-zinc-400 border border-zinc-800 rounded-lg px-3 py-1.5 bg-zinc-900/50 hover:border-purple-500/40 transition-all cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search Command</span>
            <kbd className="text-[10px] text-zinc-600 border border-zinc-800 px-1 rounded bg-zinc-950">Ctrl+K</kbd>
          </button>

          {/* Clock Widget */}
          <div className="flex items-center gap-2 text-zinc-400 font-mono text-xs border border-zinc-850 px-3 py-1.5 rounded-lg bg-zinc-900/30">
            <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>LOC: {currentTime}</span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Audio Toggle */}
            <button
              onClick={toggleAudio}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                audioEnabled 
                  ? 'bg-purple-600/20 border-purple-500/50 text-purple-400 shadow-lg shadow-purple-500/10' 
                  : 'bg-zinc-900/50 border-zinc-800 text-zinc-500 hover:text-zinc-300'
              }`}
              title={audioEnabled ? 'Mute ambient synth pad' : 'Play procedural synth sound'}
            >
              {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-zinc-200 transition-all cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Terminal CLI Button */}
            <button
              onClick={() => setTerminalOpen(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-cyan-500/20 bg-cyan-600/10 text-cyan-400 text-xs font-mono hover:bg-cyan-600/20 transition-all cursor-pointer"
              title="Open console CLI (Ctrl+`)"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">OS Shell</span>
            </button>
          </div>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setTerminalOpen(true)}
            className="p-2 rounded-lg border border-cyan-500/20 bg-cyan-600/10 text-cyan-400"
          >
            <Terminal className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg border border-zinc-800 bg-zinc-900/50 text-zinc-400"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Main OS Panel */}
      <div className="flex-1 flex flex-col md:flex-row relative">
        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 top-[57px] z-30 bg-zinc-950/95 backdrop-blur-md flex flex-col p-6 space-y-4 md:hidden">
            <button
              onClick={() => { setSearchOpen(true); setMobileMenuOpen(false); }}
              className="flex items-center justify-between p-3 rounded-lg border border-zinc-800 bg-zinc-900/40 text-zinc-300 font-mono text-sm"
            >
              <span className="flex items-center gap-2"><Search className="w-4 h-4" /> Search Commands</span>
              <kbd className="text-xs bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">Ctrl+K</kbd>
            </button>

            <div className="flex flex-col gap-1">
              {menuItems.map(item => {
                const Icon = item.icon
                const isActive = activeTab === item.id && location.pathname === '/'
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      handleTabClick(item.id)
                      setMobileMenuOpen(false)
                    }}
                    className={`flex items-center gap-3 p-3.5 rounded-lg text-left text-base font-semibold ${
                      isActive
                        ? 'bg-purple-600 text-white'
                        : 'text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="flex items-center justify-around pt-6 border-t border-zinc-900">
              <button
                onClick={toggleTheme}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-900/40 text-zinc-400 text-sm"
              >
                {theme === 'dark' ? <Sun className="w-4.5 h-4.5 text-yellow-400" /> : <Moon className="w-4.5 h-4.5" />}
                <span>{theme === 'dark' ? 'Light' : 'Dark'} Mode</span>
              </button>
              
              <button
                onClick={toggleAudio}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm ${
                  audioEnabled ? 'border-purple-500 text-purple-400 bg-purple-500/10' : 'border-zinc-800 text-zinc-500 bg-zinc-900/40'
                }`}
              >
                {audioEnabled ? <Volume2 className="w-4.5 h-4.5" /> : <VolumeX className="w-4.5 h-4.5" />}
                <span>Sound Pad</span>
              </button>
            </div>
            
            <div className="mt-auto text-center font-mono text-[10px] text-zinc-600">
              System Core: React 19 + Tailwind v4
            </div>
          </div>
        )}

        {/* Sidebar Dock (Desktop) */}
        <aside className="hidden md:flex flex-col w-64 border-r border-zinc-800/80 bg-zinc-950/40 p-4 shrink-0 justify-between">
          <div className="space-y-6">
            <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest px-2">Navigation Panel</div>
            
            <nav className="flex flex-col gap-1">
              {menuItems.map(item => {
                const Icon = item.icon
                const isActive = activeTab === item.id && location.pathname === '/'
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-left text-xs font-mono transition-all cursor-pointer ${
                      isActive 
                        ? 'bg-purple-600/15 border border-purple-500/20 text-white font-bold shadow-lg shadow-purple-500/5' 
                        : 'bg-transparent border border-transparent text-zinc-400 hover:bg-zinc-900/30 hover:text-zinc-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Telemetry Info Block */}
          <div className="space-y-4 pt-6 border-t border-zinc-900">
            <div className="glass-panel p-3.5 rounded-xl border border-zinc-800/60 bg-zinc-950/60 space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                <span className="flex items-center gap-1"><Fingerprint className="w-3 h-3 text-cyan-400" /> SECURE_VISITS:</span>
                <span className="text-cyan-400 font-bold">{visitorCount}</span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                <span>AVAILABILITY:</span>
                <span className="text-green-400 font-bold">IMMEDIATE</span>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                <span>RELOCATE:</span>
                <span className="text-purple-400 font-bold">OPEN</span>
              </div>
            </div>

            {/* Keyboard tips */}
            <div className="flex gap-2 items-center text-[9px] font-mono text-zinc-600 px-2">
              <Keyboard className="w-3.5 h-3.5 shrink-0" />
              <span>Press <span className="border border-zinc-800 px-1 rounded">`</span> or <span className="border border-zinc-800 px-1 rounded">Ctrl+K</span></span>
            </div>
          </div>
        </aside>

        {/* Central Workplace view */}
        <main className="flex-1 flex flex-col min-w-0 relative">
          <div className="flex-1 p-4 md:p-8 z-10 overflow-y-auto">
            {children}
          </div>

          {/* Elegant Footer */}
          <footer className="w-full py-4 px-8 border-t border-zinc-900 bg-zinc-950/20 text-center flex flex-col md:flex-row justify-between items-center text-xs text-zinc-500 font-mono z-10">
            <div>© {new Date().getFullYear()} Ansiya KH. All rights reserved.</div>
            <div className="mt-2 md:mt-0 flex gap-4">
              <span>B.Voc Software Development</span>
              <span className="text-zinc-700">|</span>
              <span>Designed & Developed by Ansiya KH</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  )
}
