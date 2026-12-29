import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ProjectCards } from '../components/ProjectCards'
import './SinglePage.css'

export function ProjectsPage() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [hash])
  return (
    <div className="sp">
      <main className="sp-section" style={{ border: 0, paddingTop: 40 }}>
        <Link to="/#projects">← Back to home</Link>
        <h2 style={{ marginTop: 16 }}>All projects</h2>
        <ProjectCards full />
      </main>
    </div>
  )
}
