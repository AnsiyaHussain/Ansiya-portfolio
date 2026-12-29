import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ShieldAlert, ArrowLeft } from 'lucide-react'

export const NotFound: React.FC = () => {
  const navigate = useNavigate()
  const [consoleInput, setConsoleInput] = useState('')
  const [logs, setLogs] = useState<string[]>([
    'KERNEL PANIC: 0x404_PAGE_NOT_FOUND',
    'Sector memory dump trace failed.',
    'Execute terminal command "home" or "bypass" to resolve.'
  ])

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = consoleInput.trim().toLowerCase()

    if (trimmed === '') return

    setLogs((prev) => [...prev, `Guest@AnsiyaOS:~$ ${consoleInput}`])

    switch (trimmed) {
      case 'help':
        setLogs((prev) => [
          ...prev,
          'Available diagnostics commands:',
          '  home     - Return to the central dashboard',
          '  bypass   - Overwrite memory sectors',
          '  clear    - Clear console warnings'
        ])
        break
      case 'home':
        setLogs((prev) => [...prev, 'Routing back to main dashboard...'])
        setTimeout(() => navigate('/'), 1000)
        break
      case 'bypass':
        setLogs((prev) => [
          ...prev,
          '  [SYSTEM SECTORS UNLOCKED]',
          '    _______________________',
          '   < SYSTEM BYPASS TRIGGERED >',
          '    -----------------------',
          '          \\   ^__^',
          '           \\  (oo)\\_______',
          '              (__)\\       )\\/\\',
          '                  ||----w |',
          '                  ||     ||',
          '  Enter "home" to proceed to portal.'
        ])
        break
      case 'clear':
        setLogs([])
        break
      default:
        setLogs((prev) => [...prev, `Command "${consoleInput}" unrecognised. Try "help".`])
    }

    setConsoleInput('')
  }

  return (
    <div className="min-h-[85vh] flex flex-col justify-center items-center px-4 font-mono select-none">
      <div className="w-full max-w-xl glass-panel p-6 rounded-2xl border border-red-500/20 bg-zinc-950/80 scanlines text-red-500 space-y-6">
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-red-950 pb-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-500 animate-pulse" />
            <span className="text-sm font-bold">SYSTEM PANIC REPORT</span>
          </div>
          <span className="text-[10px] text-zinc-600">CODE: 0x404</span>
        </div>

        {/* Console Log Area */}
        <div className="h-64 overflow-y-auto no-scrollbar space-y-1.5 text-xs text-red-400 bg-black/60 p-4 rounded-xl border border-zinc-900">
          {logs.map((log, i) => (
            <div key={i} className="whitespace-pre-wrap break-all">
              {log}
            </div>
          ))}
        </div>

        {/* Input box */}
        <form onSubmit={handleCommand} className="flex items-center gap-2 text-xs border-t border-red-950 pt-4">
          <span className="text-red-700">diagnostics:~$</span>
          <input
            type="text"
            value={consoleInput}
            onChange={(e) => setConsoleInput(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-red-400 focus:ring-0"
            placeholder="Type command ('help', 'home')..."
            autoComplete="off"
            spellCheck="false"
          />
        </form>

        <div className="flex justify-between items-center pt-2 text-[10px] text-zinc-500 border-t border-red-950/20">
          <Link to="/" className="flex items-center gap-1.5 hover:text-red-400 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Go Home</span>
          </Link>
          <span>AnsiyaOS Core v1.0.0</span>
        </div>
      </div>
    </div>
  )
}
