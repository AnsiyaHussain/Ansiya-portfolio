import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import { ArrowUpRight, ExternalLink, X } from 'lucide-react'
import { projectsData } from '../data/projects'
import type { Project } from '../data/projects'
import './ProjectCards.css'

// Screenshots placed in public/projects/
const images: Record<string, string> = {
  'documind-ai': 'projects/documind.png',
  'cicada-rise': 'projects/cicada.png',
  'hotel-hive': 'projects/hotel-management.png',
  'linguaflow': 'projects/linguaflow.png',
}

// Alternating portfolio palette tones for the homepage stacked deck
const cardTones = ['tone-sand', 'tone-ivory', 'tone-sage', 'tone-charcoal', 'tone-sand'] as const

function Cover({ id, title, onLoad }: { id: string; title: string; onLoad?: () => void }) {
  const [missing, setMissing] = useState(false)
  if (!images[id] || missing) {
    return (
      <div className="pc-fallback" aria-hidden="true">
        <span>{title[0]}</span>
        <small>Source on GitHub</small>
      </div>
    )
  }
  return (
    <img
      src={`${import.meta.env.BASE_URL}${images[id]}`}
      alt={`${title} screenshot`}
      loading="lazy"
      decoding="async"
      onLoad={onLoad}
      onError={() => setMissing(true)}
    />
  )
}

function hasLiveUrl(url?: string): url is string {
  return Boolean(url && url !== '#')
}

function useIsDesktopDeck() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  )

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)')
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
    setIsDesktop(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return isDesktop
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null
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
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.2, 0.7, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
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
                  <span className="pm-initial" aria-hidden="true">
                    {project.title[0]}
                  </span>
                )}
              </div>

              <div className="pm-content">
                <div className="pm-meta">
                  <span className="pm-badge">{project.timeline}</span>
                  {project.category.map((c) => (
                    <span key={c} className="pm-badge subtle">
                      {c}
                    </span>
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
                    {project.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>

                <div className="pm-block">
                  <h4>Technologies Used</h4>
                  <div className="pm-tags">
                    {project.techStack.map((t) => (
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
                      {project.futureImprovements.map((item) => (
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
                GitHub Repository <ExternalLink size={14} />
              </a>
              {hasLiveUrl(project.liveUrl) && (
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

function CardBody({
  project,
  index,
  maxTags = 4,
  onSelect,
  onImageLoad,
}: {
  project: Project
  index: number
  maxTags?: number
  onSelect: (project: Project) => void
  onImageLoad?: () => void
}) {
  return (
    <>
      <div className="pc-stack-media">
        <div className="pc-stack-frame">
          <Cover id={project.id} title={project.title} onLoad={onImageLoad} />
          <span className="pc-num-pill">0{index + 1}</span>
        </div>
      </div>

      <div className="pc-stack-info">
        <div className="pc-stack-meta">
          <span className="pc-cat">
            0{index + 1} · {project.category[0]}
          </span>
          <span className="pc-time">{project.timeline}</span>
        </div>

        <h3>{project.title}</h3>
        <p className="pc-stack-desc">{project.shortDescription}</p>

        <div className="pc-tags" aria-label={`Technologies used in ${project.title}`}>
          {project.techStack.slice(0, maxTags).map((t) => (
            <span key={t}>{t}</span>
          ))}
          {project.techStack.length > maxTags && (
            <span className="pc-tag-more">+{project.techStack.length - maxTags}</span>
          )}
        </div>

        <div className="pc-stack-actions">
          <button
            type="button"
            className="pc-view-btn"
            onClick={() => onSelect(project)}
          >
            View Project <ArrowUpRight size={14} aria-hidden="true" />
          </button>
          <div className="pc-links-inline">
            {hasLiveUrl(project.liveUrl) && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live demo`}
              >
                Live <ExternalLink size={12} aria-hidden="true" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub repository`}
            >
              GitHub <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </>
  )
}

/** Tablet & desktop (>= 768px): staggered sticky overlapping deck */
function DesktopStackedCard({
  project,
  index,
  total,
  progress,
  onSelect,
  onImageLoad,
}: {
  project: Project
  index: number
  total: number
  progress: MotionValue<number>
  onSelect: (project: Project) => void
  onImageLoad: () => void
}) {
  const tone = cardTones[index % cardTones.length]
  const isReversed = index % 2 === 1
  const staggerClass = isReversed ? 'is-stagger-right' : 'is-stagger-left'
  const targetScale = 1 - (total - 1 - index) * 0.025
  const rangeStart = index / total
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale])

  const slotStyle = {
    top: `${92 + index * 14}px`,
    zIndex: index + 1,
  } as CSSProperties

  return (
    <div id={project.id} className={`pc-slot is-sticky ${staggerClass}`} style={slotStyle}>
      <motion.article
        className={`pc-stack-card ${tone} ${isReversed ? 'is-reversed' : ''}`}
        style={{ scale, transformOrigin: 'top center' }}
      >
        <CardBody
          project={project}
          index={index}
          onSelect={onSelect}
          onImageLoad={onImageLoad}
        />
      </motion.article>
    </div>
  )
}

/**
 * Mobile (< 768px): compact sticky overlapping card-stack experience matching desktop,
 * tuned for touch devices (tighter top peek offset, subtle scale/depth recession,
 * always opacity: 1 so no card ever stays hidden, and tactile whileTap feedback).
 */
function MobileStackedCard({
  project,
  index,
  total,
  progress,
  onSelect,
  onImageLoad,
}: {
  project: Project
  index: number
  total: number
  progress: MotionValue<number>
  onSelect: (project: Project) => void
  onImageLoad: () => void
}) {
  const tone = cardTones[index % cardTones.length]
  const targetScale = 1 - (total - 1 - index) * 0.032
  const rangeStart = index / total
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale], { clamp: true })
  const y = useTransform(progress, [rangeStart, 1], [0, -(total - 1 - index) * 2], { clamp: true })

  const slotStyle = {
    top: `${74 + index * 10}px`,
    zIndex: index + 1,
  } as CSSProperties

  return (
    <div id={project.id} className="pc-slot is-mobile is-mobile-sticky" style={slotStyle}>
      <motion.article
        className={`pc-stack-card is-mobile-card ${tone}`}
        style={{ scale, y, transformOrigin: 'top center' }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
      >
        <CardBody
          project={project}
          index={index}
          maxTags={3}
          onSelect={onSelect}
          onImageLoad={onImageLoad}
        />
      </motion.article>
    </div>
  )
}

function MobileStackedDeck({
  onSelect,
  onImageLoad,
}: {
  onSelect: (project: Project) => void
  onImageLoad: () => void
}) {
  const deckRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ['start start', 'end end'],
  })

  return (
    <div ref={deckRef} className="pc-deck is-mobile-stacked">
      {projectsData.map((project, index) => (
        <MobileStackedCard
          key={project.id}
          project={project}
          index={index}
          total={projectsData.length}
          progress={scrollYProgress}
          onSelect={onSelect}
          onImageLoad={onImageLoad}
        />
      ))}
    </div>
  )
}

function ReducedMotionMobileDeck({
  onSelect,
  onImageLoad,
}: {
  onSelect: (project: Project) => void
  onImageLoad: () => void
}) {
  return (
    <div className="pc-deck is-flow">
      {projectsData.map((project, index) => {
        const tone = cardTones[index % cardTones.length]
        return (
          <div key={project.id} id={project.id} className="pc-slot is-mobile">
            <article className={`pc-stack-card is-mobile-card ${tone}`}>
              <CardBody
                project={project}
                index={index}
                maxTags={3}
                onSelect={onSelect}
                onImageLoad={onImageLoad}
              />
            </article>
          </div>
        )
      })}
    </div>
  )
}

/** Compact 2-column gallery card for the dedicated /projects page */
function GalleryProjectCard({
  project,
  index,
  onSelect,
}: {
  project: Project
  index: number
  onSelect: (project: Project) => void
}) {
  return (
    <motion.article
      id={project.id}
      className="pg-card"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.42, delay: (index % 2) * 0.06, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <div className="pg-media">
        <Cover id={project.id} title={project.title} />
        <span className="pc-num-pill">0{index + 1}</span>
      </div>

      <div className="pg-body">
        <div className="pc-stack-meta">
          <span className="pc-cat">{project.category.slice(0, 2).join(' · ')}</span>
          <span className="pc-time">{project.timeline}</span>
        </div>

        <h3>{project.title}</h3>
        <p className="pg-desc">{project.shortDescription}</p>

        <div className="pc-tags" aria-label={`Technologies used in ${project.title}`}>
          {project.techStack.slice(0, 5).map((t) => (
            <span key={t}>{t}</span>
          ))}
          {project.techStack.length > 5 && (
            <span className="pc-tag-more">+{project.techStack.length - 5}</span>
          )}
        </div>

        <div className="pc-stack-actions">
          <button
            type="button"
            className="pc-view-btn"
            onClick={() => onSelect(project)}
          >
            View Project <ArrowUpRight size={14} aria-hidden="true" />
          </button>
          <div className="pc-links-inline">
            {hasLiveUrl(project.liveUrl) && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live demo`}
              >
                Live <ExternalLink size={12} aria-hidden="true" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub repository`}
            >
              GitHub <ExternalLink size={12} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

/** Tablet & desktop (>= 768px): owns its own useScroll ref so target never goes stale across resizes */
function DesktopStackedDeck({
  onSelect,
  onImageLoad,
}: {
  onSelect: (project: Project) => void
  onImageLoad: () => void
}) {
  const deckRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ['start start', 'end end'],
  })

  return (
    <div ref={deckRef} className="pc-deck is-stacked">
      {projectsData.map((project, index) => (
        <DesktopStackedCard
          key={project.id}
          project={project}
          index={index}
          total={projectsData.length}
          progress={scrollYProgress}
          onSelect={onSelect}
          onImageLoad={onImageLoad}
        />
      ))}
    </div>
  )
}

export function ProjectCards({ full = false }: { full?: boolean }) {
  const [selected, setSelected] = useState<Project | null>(null)
  const isDesktop = useIsDesktopDeck()
  const prefersReduced = Boolean(useReducedMotion())
  const useStack = !full && isDesktop && !prefersReduced

  // Recalculate scroll-linked measurements after images load or layout switches
  const refreshScroll = () => {
    requestAnimationFrame(() => {
      window.dispatchEvent(new Event('resize'))
    })
  }

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      window.dispatchEvent(new Event('resize'))
    })
    return () => cancelAnimationFrame(id)
  }, [useStack, full])

  if (full) {
    return (
      <>
        <div className="pg-grid">
          {projectsData.map((project, index) => (
            <GalleryProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelected}
            />
          ))}
        </div>
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      </>
    )
  }

  return (
    <>
      <div className="pc-head">
        <div>
          <p className="sp-eyebrow">Selected Work</p>
          <h2>Projects</h2>
          <p className="pc-sub">
            A curated deck of full-stack applications across AI document search, e-commerce, operations, and web tooling.
          </p>
        </div>
        <Link className="sp-pill" to="/projects">
          View All Projects →
        </Link>
      </div>

      {useStack ? (
        <DesktopStackedDeck onSelect={setSelected} onImageLoad={refreshScroll} />
      ) : prefersReduced ? (
        <ReducedMotionMobileDeck onSelect={setSelected} onImageLoad={refreshScroll} />
      ) : (
        <MobileStackedDeck onSelect={setSelected} onImageLoad={refreshScroll} />
      )}

      <div className="pc-bottom-cta">
        <Link className="sp-pill sp-pill-primary" to="/projects">
          Browse All {projectsData.length} Projects in Gallery →
        </Link>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </>
  )
}
