import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Star, X } from 'lucide-react'
import { projectsData } from '../data/projects'
import type { Project } from '../data/projects'
import './ProjectCards.css'

const MAX_FEATURED = 3
const STORAGE_KEY = 'featured-project-ids'

// Screenshots placed in public/projects/
const images: Record<string, string> = {
  'documind-ai': 'projects/documind.png',
  'cicada-rise': 'projects/cicada.png',
  'hotel-hive': 'projects/hotel-management.png',
  'linguaflow': 'projects/linguaflow.png',
}

const defaultFeaturedIds = () => {
  const marked = projectsData.filter(p => p.featured).map(p => p.id)
  const fallback = marked.length > 0 ? marked : projectsData.map(p => p.id)
  return fallback.slice(0, MAX_FEATURED)
}

function loadFeaturedIds(): string[] {
  const validIds = new Set(projectsData.map(p => p.id))
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultFeaturedIds()
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return defaultFeaturedIds()
    const cleaned = [...new Set(parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id)))]
    return cleaned.length > 0 ? cleaned.slice(0, MAX_FEATURED) : defaultFeaturedIds()
  } catch {
    return defaultFeaturedIds()
  }
}

function Cover({ id, title }: { id: string; title: string }) {
  const [missing, setMissing] = useState(false)
  if (!images[id] || missing) return <span className="pc-initial">{title[0]}</span>
  return (
    <img
      src={`${import.meta.env.BASE_URL}${images[id]}`}
      alt={`${title} screenshot`}
      loading="lazy"
      onError={() => setMissing(true)}
    />
  )
}

function ProjectModal({
  project,
  isFeatured,
  onClose,
}: {
  project: Project | null
  isFeatured: boolean
  onClose: () => void
}) {
  const [imgMissing, setImgMissing] = useState(false)

  useEffect(() => {
    setImgMissing(false)
  }, [project?.id])

  useEffect(() => {
    if (!project) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className="pm-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="presentation"
        >
          <motion.div
            className="pm-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pm-title"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              className="pm-close"
              onClick={onClose}
              aria-label="Close project details"
            >
              <X size={18} />
            </button>

            <div className="pm-scroll">
              <div className="pm-hero">
                {images[project.id] && !imgMissing ? (
                  <img
                    src={`${import.meta.env.BASE_URL}${images[project.id]}`}
                    alt={`${project.title} preview`}
                    onError={() => setImgMissing(true)}
                  />
                ) : (
                  <span className="pm-initial">{project.title[0]}</span>
                )}
              </div>

              <div className="pm-content">
                <div className="pm-meta">
                  {isFeatured && (
                    <span className="pm-badge is-featured">
                      <Star size={12} fill="currentColor" /> Featured
                    </span>
                  )}
                  <span className="pm-badge">{project.timeline}</span>
                  {project.category.map(c => (
                    <span key={c} className="pm-badge subtle">{c}</span>
                  ))}
                </div>

                <h3 id="pm-title">{project.title}</h3>
                <p className="pm-lead">{project.description}</p>

                <div className="pm-two-col">
                  <div className="pm-box">
                    <h4>Problem</h4>
                    <p>{project.problem}</p>
                  </div>
                  <div className="pm-box">
                    <h4>Solution</h4>
                    <p>{project.solution}</p>
                  </div>
                </div>

                <div className="pm-block">
                  <h4>Key Features</h4>
                  <ul className="pm-list">
                    {project.features.map(f => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>

                <div className="pm-block">
                  <h4>Tech Stack</h4>
                  <div className="pm-tags">
                    {project.techStack.map(t => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>

                <div className="pm-block">
                  <h4>Architecture</h4>
                  <p className="pm-arch">{project.architecture}</p>
                </div>

                <div className="pm-two-col">
                  <div className="pm-box">
                    <h4>Challenges</h4>
                    <p>{project.challenges}</p>
                  </div>
                  <div className="pm-box">
                    <h4>Lessons Learned</h4>
                    <p>{project.lessonsLearned}</p>
                  </div>
                </div>

                {project.futureImprovements.length > 0 && (
                  <div className="pm-block">
                    <h4>Future Improvements</h4>
                    <ul className="pm-list">
                      {project.futureImprovements.map(item => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="pm-footer">
              <a
                className="sp-pill pm-primary"
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                View on GitHub <ExternalLink size={14} />
              </a>
              {project.liveUrl && project.liveUrl !== '#' && (
                <a
                  className="sp-pill"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo <ExternalLink size={14} />
                </a>
              )}
              <button type="button" className="sp-pill pm-close-btn" onClick={onClose}>
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

export function ProjectCards({ full = false }: { full?: boolean }) {
  const [featuredIds, setFeaturedIds] = useState<string[]>(loadFeaturedIds)
  const [selected, setSelected] = useState<Project | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setFeaturedIds(loadFeaturedIds())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(null), 2800)
    return () => window.clearTimeout(timer)
  }, [notice])

  const toggleFeatured = (id: string) => {
    setFeaturedIds(prev => {
      let next: string[]
      if (prev.includes(id)) {
        next = prev.filter(item => item !== id)
        setNotice(null)
      } else if (prev.length >= MAX_FEATURED) {
        setNotice(`Max ${MAX_FEATURED} featured projects — unstar one first.`)
        return prev
      } else {
        next = [...prev, id]
        setNotice(null)
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // storage unavailable
      }
      return next
    })
  }

  const featuredSet = new Set(featuredIds)
  const visibleProjects = full
    ? projectsData
    : projectsData.filter(p => featuredSet.has(p.id)).slice(0, MAX_FEATURED)

  return (
    <>
      {!full ? (
        <div className="pc-head">
          <h2>Projects</h2>
          <Link className="sp-pill" to="/projects">
            Show more →
          </Link>
        </div>
      ) : (
        <div className="pc-toolbar">
          <div className="pc-featured-info">
            <span className="pc-featured-count">
              <Star size={14} fill="currentColor" />
              {featuredIds.length} / {MAX_FEATURED} featured on home
            </span>
            <p className="pc-hint">
              Star up to {MAX_FEATURED} projects to display in the front Projects row.
            </p>
          </div>
          {notice && (
            <span className="pc-notice" role="status">
              {notice}
            </span>
          )}
        </div>
      )}

      <div className={`pc-grid ${full ? 'full' : ''}`}>
        {visibleProjects.map((p, i) => {
          const isFeatured = featuredSet.has(p.id)
          const index = projectsData.findIndex(item => item.id === p.id)
          const visibleTags = p.techStack.slice(0, 4)
          const extraTags = p.techStack.length - visibleTags.length

          return (
            <motion.article
              key={p.id}
              id={p.id}
              className="pc-item"
              initial="from"
              whileInView="to"
              viewport={{ once: true, amount: 0.15 }}
            >
              <motion.div
                className={`pc-card ${full && isFeatured ? 'is-featured' : ''}`}
                variants={{ from: { y: 50, rotateX: 10 }, to: { y: 0, rotateX: 0 } }}
                transition={{ duration: 0.75, delay: (i % 3) * 0.12, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <div className="pc-cover">
                  <Cover id={p.id} title={p.title} />
                  <b>0{index + 1}</b>
                  {full && (
                    <button
                      type="button"
                      className={`pc-star ${isFeatured ? 'is-active' : ''}`}
                      onClick={() => toggleFeatured(p.id)}
                      aria-pressed={isFeatured}
                      aria-label={
                        isFeatured
                          ? `Remove ${p.title} from featured home projects`
                          : `Star ${p.title} to feature on home`
                      }
                      title={isFeatured ? 'Featured on home (click to unstar)' : 'Star to show on home'}
                    >
                      <Star size={15} fill={isFeatured ? 'currentColor' : 'none'} />
                    </button>
                  )}
                </div>

                <div className="pc-body">
                  <h3>{p.title}</h3>
                  <p className="pc-desc">{p.shortDescription}</p>
                  <div className="pc-tags">
                    {visibleTags.map(t => (
                      <span key={t}>{t}</span>
                    ))}
                    {extraTags > 0 && <span className="pc-tag-more">+{extraTags}</span>}
                  </div>
                  <div className="pc-actions">
                    <button
                      type="button"
                      className="pc-link"
                      onClick={() => setSelected(p)}
                    >
                      View details <i>→</i>
                    </button>
                    {full && (
                      <a
                        className="pc-github"
                        href={p.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${p.title} GitHub repository`}
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.article>
          )
        })}
      </div>

      <ProjectModal
        project={selected}
        isFeatured={selected ? featuredSet.has(selected.id) : false}
        onClose={() => setSelected(null)}
      />
    </>
  )
}
