import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ProjectCards } from '../components/ProjectCards'
import { ThemeToggle } from '../components/ThemeToggle'
import './SinglePage.css'

export function ProjectsPage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [hash])

  return (
    <div className="sp">
      <header className="sp-subnav">
        <Link className="sp-back-link" to="/#projects">
          ← Back to portfolio
        </Link>
        <ThemeToggle />
      </header>
      <main className="sp-section" style={{ borderTop: 0, paddingTop: 48 }}>
        <p className="sp-eyebrow">Complete Archive</p>
        <h2 style={{ marginTop: 8, marginBottom: 12 }}>All Projects</h2>
        <p className="pc-sub" style={{ marginBottom: 34 }}>
          Explore problem statements, engineering solutions, technologies used, and source repositories.
        </p>
        <ProjectCards full />
      </main>
    </div>
  )
}
