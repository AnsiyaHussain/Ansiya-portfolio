import React, { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import { Briefcase, Menu, Sparkles as SparkleIcon, X } from 'lucide-react'
import { FaEnvelope, FaFileArrowDown, FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa6'
import { useTheme } from '../context/ThemeContext'
import { About } from '../components/About'
import { Skills } from '../components/Skills'
import { ProjectCards } from '../components/ProjectCards'
import { IntroAnimation, shouldPlayIntro } from '../components/IntroAnimation'
import { FloatingCode } from '../components/FloatingCode'
import { PortraitAudio } from '../components/PortraitAudio'
import { ThemeToggle } from '../components/ThemeToggle'
import portrait from '../assets/portrait.webp'
import './SinglePage.css'

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const cv = `${import.meta.env.BASE_URL}Ansiya_K_H_CV.pdf`
const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

const scrollToSection = (id: string, behavior?: ScrollBehavior) => {
  const target = document.getElementById(id)
  if (!target) return
  const header = document.querySelector<HTMLElement>('.sp-nav')
  const headerHeight = header ? header.getBoundingClientRect().height : 64
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight)
  window.scrollTo({
    top,
    behavior: behavior ?? (calm() ? 'auto' : 'smooth'),
  })
}

const experienceItems = [
  {
    role: 'Python Developer',
    company: 'Softreey IT Services',
    location: 'Bangalore',
    date: 'Nov 2025 – Dec 2025',
    description:
      'Built backend features, maintained a US-based client application, and integrated Stripe payments.',
    techs: ['Python', 'Django', 'Stripe'],
  },
  {
    role: 'Freelance Full Stack Developer',
    company: 'Independent',
    location: 'Kerala',
    date: 'Dec 2024 – Feb 2025',
    description:
      'Guided two final-year student teams through Python and Django full-stack projects.',
    techs: ['Python', 'Django', 'REST APIs'],
  },
  {
    role: 'Web Application Developer (Contract)',
    company: 'Grapesgenix Technical Solutions',
    location: 'Thrissur',
    date: 'Aug 2024 – Nov 2024',
    description:
      'Developed and maintained Django features and REST APIs with frontend integration and testing.',
    techs: ['Django', 'REST APIs', 'Git'],
  },
]

const contacts = [
  {
    label: 'Email',
    text: 'ansiyahussain.dev@gmail.com',
    href: 'mailto:ansiyahussain.dev@gmail.com',
    Icon: FaEnvelope,
  },
  {
    label: 'LinkedIn',
    text: 'ansiya-k-h-9890a32ab',
    href: 'https://linkedin.com/in/ansiya-k-h-9890a32ab',
    Icon: FaLinkedinIn,
  },
  {
    label: 'GitHub',
    text: 'AnsiyaHussain',
    href: 'https://github.com/AnsiyaHussain',
    Icon: FaGithub,
  },
  {
    label: 'Instagram',
    text: '@siaah_hussain',
    href: 'https://www.instagram.com/siaah_hussain/',
    Icon: FaInstagram,
  },
  {
    label: 'CV',
    text: 'Download Resume (PDF)',
    href: cv,
    Icon: FaFileArrowDown,
    download: true,
  },
]

export const SinglePage: React.FC = () => {
  const { activeTab, setActiveTab } = useTheme()
  const { search, hash } = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const skipNextHashScrollRef = useRef(false)
  const manualNavUntilRef = useRef(0)
  const [intro, setIntro] = useState(() => (!search && !hash ? shouldPlayIntro() : false))

  const finish = useCallback(() => {
    setIntro(false)
  }, [])

  // Only scroll from effect on direct hash loads or browser back/forward — never on click
  useEffect(() => {
    if (intro) return
    if (skipNextHashScrollRef.current) {
      skipNextHashScrollRef.current = false
      return
    }
    const id = hash ? hash.slice(1) : ''
    if (!id) return
    const raf = requestAnimationFrame(() => {
      setActiveTab(id === 'home' ? 'overview' : id)
      scrollToSection(id, 'auto')
    })
    return () => cancelAnimationFrame(raf)
  }, [hash, intro, setActiveTab])

  // Close mobile menu on Escape or when resizing to desktop
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const media = window.matchMedia('(min-width: 961px)')
    const onMedia = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    media.addEventListener('change', onMedia)
    return () => {
      window.removeEventListener('keydown', onKey)
      media.removeEventListener('change', onMedia)
    }
  }, [menuOpen])

  // Scroll-spy keeps active nav link synced during manual scrolling
  useEffect(() => {
    if (intro || typeof IntersectionObserver === 'undefined') return
    const sectionIds = navLinks.map((l) => l.id)
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < manualNavUntilRef.current) return
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top))
        const activeId = visible[0]?.target.id
        if (activeId) {
          setActiveTab(activeId === 'home' ? 'overview' : activeId)
        }
      },
      { rootMargin: '-80px 0px -55% 0px', threshold: 0 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [intro, setActiveTab])

  const handleNav = (id: string, e?: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    e?.preventDefault()
    setMenuOpen(false)
    setActiveTab(id === 'home' ? 'overview' : id)
    // Pause scroll-spy briefly during smooth scroll so intermediate sections don't flash active
    manualNavUntilRef.current = Date.now() + 700
    const nextHash = `#${id}`
    if (window.location.hash !== nextHash) {
      skipNextHashScrollRef.current = true
      navigate({ pathname: '/', hash: nextHash }, { replace: false })
    }
    scrollToSection(id)
  }

  return (
    <>
      {intro && <IntroAnimation targetSelector=".sp" onComplete={finish} />}
      <div className="sp">
        <header className="sp-nav">
        <a href="#home" className="sp-brand" onClick={(e) => handleNav('home', e)}>
          ANSIYA KH
        </a>

        <nav className={`sp-nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
          {navLinks.map(({ id, label }) => {
            const isActive = (id === 'home' && activeTab === 'overview') || activeTab === id
            return (
              <a
                key={id}
                href={`#${id}`}
                className={isActive ? 'is-active' : undefined}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleNav(id, e)}
              >
                {label}
              </a>
            )
          })}
        </nav>

        <div className="sp-nav-actions">
          <ThemeToggle />
          <button
            type="button"
            className="sp-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <main>
        <section
          id="home"
          className={`sp-hero ${!intro ? 'sp-hero-ready' : ''}`}
          aria-label="Introduction"
        >
          <FloatingCode active={!intro} />
          <h1>
            <span className="sp-hero-sweep">PORTFOLIO</span>
          </h1>
          <div className="sp-portrait">
            <img src={portrait} width={1212} height={1298} alt="Portrait of Ansiya K H" />
            <PortraitAudio />
          </div>
          <div className="sp-caption">
            <p className="sp-role">Python Full Stack Developer</p>
            <h2>
              Hi, I’m <em>Ansiya</em>
            </h2>
            <p className="sp-hero-meta">Kerala, India · Open to UAE &amp; freelance</p>
            <div className="sp-hero-actions">
              <a
                href="#projects"
                className="sp-pill sp-pill-primary"
                onClick={(e) => handleNav('projects', e)}
              >
                View my projects →
              </a>
              <a
                href="#contact"
                className="sp-pill"
                onClick={(e) => handleNav('contact', e)}
              >
                Contact me
              </a>
            </div>
          </div>
        </section>

        <About />
        <Skills />

        <motion.section
          id="experience"
          className="sp-section"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div className="sp-section-head">
            <p className="sp-eyebrow">Career Path</p>
            <h2>Experience</h2>
          </div>

          <div className="sp-exp-list">
            {experienceItems.map((item, i) => (
              <motion.article
                key={`${item.company}-${item.date}`}
                className="sp-exp-item"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: i * 0.06, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <div className="sp-exp-head">
                  <div className="sp-exp-role-group">
                    <h3>{item.role}</h3>
                    <p className="sp-exp-company">
                      {item.company}
                      <span className="sp-exp-sep" aria-hidden="true">·</span>
                      <span className="sp-exp-location">{item.location}</span>
                    </p>
                  </div>
                  <p className="sp-exp-date">{item.date}</p>
                </div>

                <p className="sp-exp-desc">{item.description}</p>

                <p className="sp-exp-tech" aria-label={`Technologies used at ${item.company}`}>
                  {item.techs.map((tech, idx) => (
                    <React.Fragment key={tech}>
                      {idx > 0 && (
                        <span className="sp-exp-dot" aria-hidden="true">
                          ·
                        </span>
                      )}
                      <span>{tech}</span>
                    </React.Fragment>
                  ))}
                </p>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <section id="projects" className="sp-section">
          <ProjectCards />
        </section>

        <motion.section
          id="education"
          className="sp-section"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div className="sp-section-head sp-edu-head">
            <p className="sp-eyebrow sp-edu-eyebrow">Academic Background</p>
            <h2>Education</h2>
          </div>

          <div className="sp-edu-timeline">
            <motion.article
              className="sp-edu-entry"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <span className="sp-edu-marker is-academic" aria-hidden="true" />
              <div className="sp-edu-content">
                <div className="sp-edu-row">
                  <div className="sp-edu-main">
                    <span className="sp-edu-label">Academic Education</span>
                    <h3>B.Voc in Software Development</h3>
                    <p className="sp-edu-inst">Carmel College, Mala</p>
                    <p className="sp-edu-sub">University of Calicut</p>
                  </div>
                  <p className="sp-edu-date">2023</p>
                </div>
              </div>
            </motion.article>

            <motion.article
              className="sp-edu-entry"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <span className="sp-edu-marker is-training" aria-hidden="true" />
              <div className="sp-edu-content">
                <div className="sp-edu-row">
                  <div className="sp-edu-main">
                    <span className="sp-edu-label is-training">Professional Training</span>
                    <h3>Full Stack Development — Specialisation in Python &amp; Django</h3>
                    <p className="sp-edu-inst">Luminar Technolab</p>
                    <p className="sp-edu-sub">
                      <span>Training / Internship</span>
                      <span className="sp-edu-sep" aria-hidden="true">·</span>
                      <span>Duration: 6 months</span>
                    </p>
                  </div>
                  <p className="sp-edu-date">Completed April 2024</p>
                </div>
              </div>
            </motion.article>
          </div>
        </motion.section>

        <div className="sp-contact-wrap">
          <section id="contact" className="sp-section sp-contact">
            <div className="sp-contact-intro">
              <p className="sp-eyebrow sp-eyebrow-light">Get in Touch</p>
              <h2>Let’s build something meaningful.</h2>
              <p className="sp-contact-copy">
                Available for Python / Django Full Stack Developer opportunities in the UAE as well as freelance and remote collaborations.
              </p>

              <div className="sp-enquiries">
                <a
                  href="mailto:ansiyahussain.dev@gmail.com?subject=UAE%20Employment%20Opportunity%20%E2%80%94%20Python%2FDjango%20Developer"
                  className="sp-enquiry-card"
                >
                  <Briefcase size={16} aria-hidden="true" />
                  <div>
                    <small>UAE Opportunities</small>
                    <span>Enquire about full-time roles →</span>
                  </div>
                </a>
                <a
                  href="mailto:ansiyahussain.dev@gmail.com?subject=Freelance%20Project%20Enquiry"
                  className="sp-enquiry-card"
                >
                  <SparkleIcon size={16} aria-hidden="true" />
                  <div>
                    <small>Freelance Enquiries</small>
                    <span>Start a project conversation →</span>
                  </div>
                </a>
              </div>

              <div className="sp-socials" aria-label="Social links">
                {contacts
                  .filter((c) => !c.download)
                  .map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target={label === 'Email' ? undefined : '_blank'}
                      rel={label === 'Email' ? undefined : 'noreferrer'}
                      aria-label={label}
                      title={label}
                    >
                      <Icon aria-hidden="true" />
                    </a>
                  ))}
              </div>
            </div>

            <ul className="sp-contact-list">
              {contacts.map(({ label, text, href, Icon, download }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(download
                      ? { download: true }
                      : label === 'Email'
                        ? {}
                        : { target: '_blank', rel: 'noreferrer' })}
                  >
                    <small className="sp-contact-label">
                      <Icon aria-hidden="true" />
                      {label}
                    </small>
                    <span>
                      {text} {download ? '↓' : '↗'}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <footer className="sp-footer">
            <span>© {new Date().getFullYear()} Ansiya K H</span>
            <span>Python &amp; Django Full Stack Developer · Kerala, India</span>
          </footer>
        </div>
      </main>
    </div>
    </>
  )
}
