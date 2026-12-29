import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { DashboardLayout } from './components/DashboardLayout'
import { AmbientAudio } from './components/AmbientAudio'
import { CommandPalette } from './components/CommandPalette'
import { Terminal } from './components/Terminal'
import { ProjectDetail } from './pages/ProjectDetail'
import { BlogPage } from './pages/BlogPage'
import { NotFound } from './pages/NotFound'
import { SinglePage } from './pages/SinglePage'
import { ProjectsPage } from './pages/ProjectsPage'
import './App.css'
import { Sparkles } from './components/Sparkles'

function App() {
  return (
    <ThemeProvider>
      <Router basename={import.meta.env.BASE_URL}>
        {/* Procedural Synthesizer audio node handler */}
        <AmbientAudio />

        {/* Global command bar overlay (Ctrl+K) */}
        <CommandPalette />

        {/* Global draggable console overlay (Ctrl+`) */}
        <Terminal />

        <Routes>
          <Route path="/" element={<SinglePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/project/:id" element={<DashboardLayout><ProjectDetail /></DashboardLayout>} />
          <Route path="/blog/:id" element={<DashboardLayout><BlogPage /></DashboardLayout>} />
          <Route path="*" element={<DashboardLayout><NotFound /></DashboardLayout>} />
        </Routes>
      </Router>
      <Sparkles />
    </ThemeProvider>
  )
}

export default App
