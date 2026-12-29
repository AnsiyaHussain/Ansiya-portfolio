import React, { useState, useRef, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'
import { skillsData } from '../data/skills'
import { projectsData } from '../data/projects'

interface LogLine {
  text: string
  type: 'input' | 'output' | 'error' | 'success'
}

export const Terminal: React.FC = () => {
  const { terminalOpen, setTerminalOpen } = useTheme()
  const [history, setHistory] = useState<LogLine[]>([
    { text: 'AnsiyaOS Kernel v1.0.0-release initialized.', type: 'success' },
    { text: 'Type "help" to see available commands or "neofetch" to view system specs.', type: 'output' }
  ])
  const [input, setInput] = useState('')
  const [position, setPosition] = useState({ x: 100, y: 150 })
  const [isDragging, setIsDragging] = useState(false)
  const [matrixActive, setMatrixActive] = useState(false)
  
  const dragStartRef = useRef({ x: 0, y: 0 })
  const terminalRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  // Focus input when terminal opens
  useEffect(() => {
    if (terminalOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [terminalOpen])

  // Center terminal on mount for desktop
  useEffect(() => {
    const width = window.innerWidth
    const height = window.innerHeight
    if (width > 768) {
      setPosition({
        x: Math.floor(width / 2 - 320),
        y: Math.floor(height / 2 - 200)
      })
    } else {
      setPosition({ x: 10, y: 80 }) // mobile placement
    }
  }, [])

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [history, matrixActive])

  // Drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement
    if (target.closest('.terminal-header')) {
      setIsDragging(true)
      dragStartRef.current = {
        x: e.clientX - position.x,
        y: e.clientY - position.y
      }
    }
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        // Keep terminal inside viewport boundary
        const newX = Math.max(0, Math.min(window.innerWidth - 100, e.clientX - dragStartRef.current.x))
        const newY = Math.max(0, Math.min(window.innerHeight - 100, e.clientY - dragStartRef.current.y))
        setPosition({ x: newX, y: newY })
      }
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging])

  // Matrix digital rain loop
  useEffect(() => {
    if (!matrixActive) return
    let interval: number
    const chars = '010110010101001011101010011010110100101010101'
    
    interval = window.setInterval(() => {
      const line = Array.from({ length: 40 }, () => chars[Math.floor(Math.random() * chars.length)]).join(' ')
      setHistory((prev) => [...prev.slice(-30), { text: line, type: 'success' }])
    }, 100)

    // Stop matrix after 10 seconds
    const timeout = setTimeout(() => {
      setMatrixActive(false)
      setHistory((prev) => [...prev, { text: 'Matrix simulation terminated.', type: 'output' }])
    }, 8000)

    return () => {
      clearInterval(interval)
      clearTimeout(timeout)
    }
  }, [matrixActive])

  const executeCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase()
    const args = trimmed.split(' ')
    const cmd = args[0]
    
    let response: LogLine[] = []

    if (trimmed === '') return

    setHistory((prev) => [...prev, { text: `Guest@AnsiyaOS:~$ ${cmdStr}`, type: 'input' }])

    switch (cmd) {
      case 'help':
        response = [
          { text: 'Available commands:', type: 'success' },
          { text: '  neofetch    - Show system profile and stats', type: 'output' },
          { text: '  about       - Read professional bio', type: 'output' },
          { text: '  skills      - List expertise and backend stacks', type: 'output' },
          { text: '  projects    - List projects or details (e.g. projects 1)', type: 'output' },
          { text: '  contact     - Display communication credentials', type: 'output' },
          { text: '  matrix      - Trigger green cyber simulation', type: 'output' },
          { text: '  clear       - Wipe terminal logs', type: 'output' },
          { text: '  exit        - Close the console dashboard', type: 'output' }
        ]
        break
      case 'clear':
        setHistory([])
        setInput('')
        return
      case 'exit':
        setTerminalOpen(false)
        setInput('')
        return
      case 'matrix':
        setMatrixActive(true)
        response = [{ text: 'Initializing digital stream matrix...', type: 'success' }]
        break
      case 'neofetch':
        response = [
          { text: '     .---.       ANSIYA KH @ AnsiyaOS', type: 'success' },
          { text: '    /     \\      ------------------', type: 'output' },
          { text: '    \\  O  /      OS: Django-Vite Core Architecture', type: 'output' },
          { text: '     `---`       Host: Python Full Stack Developer / Django Specialist', type: 'output' },
          { text: '    /     \\      Kernel: React 19 / TypeScript v5.5', type: 'output' },
          { text: '   |  | |  |     Uptime: Active for immediate hiring', type: 'output' },
          { text: '   |__|_|__|     Shell: TailwindCSS Engine v4.0', type: 'output' },
          { text: '    |     |      IDE: VS Code / VIM / Postman API Gateway', type: 'output' },
          { text: '    |  |  |      CPU: Problem Solver & Continuous Learner', type: 'output' },
          { text: '    |__|__|      Memory: 100% focused on clean code & scalable systems', type: 'output' }
        ]
        break
      case 'about':
        response = [
          { text: 'ANSIYA KH - Python Full Stack Developer & Django Specialist', type: 'success' },
          { text: 'I hold a B.Voc in Software Development and engineer highly scalable backend architectures and elegant user interfaces.', type: 'output' },
          { text: 'Key focus areas: Django REST Framework, database query optimization, Redis/Celery background processes, responsive frontend systems in React.', type: 'output' },
          { text: 'Available immediately for Remote or Hybrid software engineer positions.', type: 'output' }
        ]
        break
      case 'skills':
        const grouped: { [key: string]: string[] } = {}
        skillsData.forEach(s => {
          if (!grouped[s.category]) grouped[s.category] = []
          grouped[s.category].push(s.name)
        })
        response = [
          { text: 'SKILLS ECOSYSTEM:', type: 'success' },
          ...Object.keys(grouped).map(cat => ({
            text: `  [${cat.toUpperCase()}]: ${grouped[cat].join(', ')}`,
            type: 'output' as const
          }))
        ]
        break
      case 'projects':
        if (args[1]) {
          const index = parseInt(args[1]) - 1
          if (!isNaN(index) && projectsData[index]) {
            const p = projectsData[index]
            response = [
              { text: `PROJECT DETAIL: ${p.title.toUpperCase()}`, type: 'success' },
              { text: `  Short Description: ${p.shortDescription}`, type: 'output' },
              { text: `  Problem Statement: ${p.problem}`, type: 'output' },
              { text: `  Solution: ${p.solution}`, type: 'output' },
              { text: `  Tech Stack: ${p.techStack.join(', ')}`, type: 'output' },
              { text: `  GitHub Link: ${p.githubUrl}`, type: 'output' }
            ]
          } else {
            response = [{ text: `Error: Project index "${args[1]}" not found. Try "projects" to list.`, type: 'error' }]
          }
        } else {
          response = [
            { text: 'FEATURED PROJECTS (Type "projects <index>" for case study):', type: 'success' },
            ...projectsData.map((p, idx) => ({
              text: `  [${idx + 1}] ${p.title} - ${p.shortDescription}`,
              type: 'output' as const
            }))
          ]
        }
        break
      case 'contact':
        response = [
          { text: 'COMMUNICATION GATEWAYS:', type: 'success' },
          { text: '  Email    : ansiyahussain.dev@gmail.com (Available immediately)', type: 'output' },
          { text: '  Location : Kerala, India (Open to relocate)', type: 'output' },
          { text: '  GitHub   : https://github.com/AnsiyaHussain', type: 'output' },
          { text: '  LinkedIn : https://linkedin.com/in/ansiya-k-h-9890a32ab', type: 'output' }
        ]
        break
      default:
        response = [{ text: `Command not found: "${cmd}". Type "help" for a list of active commands.`, type: 'error' }]
    }

    setHistory((prev) => [...prev, ...response])
    setInput('')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    executeCommand(input)
  }

  if (!terminalOpen) return null

  return (
    <div
      ref={terminalRef}
      className="terminal-window fixed z-50 w-full max-w-[640px] h-[400px] flex flex-col rounded-xl overflow-hidden glass-panel scanlines select-none cursor-default font-mono border-zinc-800 text-green-400 bg-zinc-950/90 text-sm md:w-[640px]"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
      onMouseDown={handleMouseDown}
    >
      {/* Header / Draggable zone */}
      <div className="terminal-header flex items-center justify-between px-4 py-2 border-b border-zinc-800 bg-zinc-900/60 cursor-move">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setTerminalOpen(false)}
            className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors cursor-pointer"
          />
          <div className="w-3 h-3 rounded-full bg-yellow-500 cursor-pointer" />
          <div className="w-3 h-3 rounded-full bg-green-500 cursor-pointer" />
        </div>
        <div className="text-zinc-400 text-xs select-none">Guest@AnsiyaOS: ~ (Ctrl+` to toggle)</div>
        <div className="w-8" /> {/* Balance */}
      </div>

      {/* Screen logs */}
      <div
        ref={scrollRef}
        className="flex-1 p-4 overflow-y-auto overflow-x-hidden no-scrollbar bg-black/90"
      >
        <div className="space-y-1">
          {history.map((line, idx) => (
            <div
              key={idx}
              className={`whitespace-pre-wrap break-all ${
                line.type === 'input'
                  ? 'text-zinc-300'
                  : line.type === 'error'
                  ? 'text-red-500'
                  : line.type === 'success'
                  ? 'text-cyan-400'
                  : 'text-zinc-400'
              }`}
            >
              {line.text}
            </div>
          ))}
        </div>
      </div>

      {/* Input row */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 px-4 py-2 border-t border-zinc-900 bg-zinc-900/40"
      >
        <span className="text-zinc-500">Guest@AnsiyaOS:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={matrixActive}
          className="flex-1 bg-transparent border-none outline-none text-zinc-200"
          placeholder={matrixActive ? 'Simulating...' : 'Type command...'}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
        />
      </form>
    </div>
  )
}
