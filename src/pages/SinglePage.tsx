import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { About } from '../components/About'
import { Skills } from '../components/Skills'
import { ProjectCards } from '../components/ProjectCards'
import portrait from '../assets/portrait.webp'
import './SinglePage.css'
import { Intro } from '../components/Intro'
import React, { useCallback, useEffect, useState } from 'react'
import { FaEnvelope, FaFileArrowDown, FaGithub, FaInstagram, FaLinkedinIn } from 'react-icons/fa6'

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const cv = `${import.meta.env.BASE_URL}Ansiya_K_H_CV.pdf`
const links = ['about', 'skills', 'experience', 'projects', 'contact']
const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' })
const jobs = [
  ['Aug – Nov 2024', 'Web Application Developer', 'Grapesgenix, Thrissur'],
  ['Dec 2024 – Feb 2025', 'Freelance Full Stack Developer', 'Kerala'],
  ['Nov – Dec 2025', 'Python Developer', 'Softreey IT Services, Bangalore'],
]
const contacts = [
  { label: 'Email', text: 'ansiyahussain.dev@gmail.com', href: 'mailto:ansiyahussain.dev@gmail.com', Icon: FaEnvelope },
  { label: 'LinkedIn', text: 'ansiya-k-h-9890a32ab', href: 'https://linkedin.com/in/ansiya-k-h-9890a32ab', Icon: FaLinkedinIn },
  { label: 'GitHub', text: 'AnsiyaHussain', href: 'https://github.com/AnsiyaHussain', Icon: FaGithub },
  { label: 'Instagram', text: '@siaah_hussain', href: 'https://www.instagram.com/siaah_hussain/', Icon: FaInstagram },
  { label: 'CV', text: 'Download', href: cv, Icon: FaFileArrowDown, download: true },
]



export const SinglePage: React.FC = () => {
  const { activeTab, setActiveTab } = useTheme()
  const { search, hash } = useLocation()
  const [intro, setIntro] = useState(() => {
    try { if (sessionStorage.getItem('intro-seen')) return false } catch { /* storage blocked */ }
    return !calm() && !search && !hash
  })
  const finish = useCallback(() => {
    try { sessionStorage.setItem('intro-seen', '1') } catch { /* storage blocked */ }
    setIntro(false)
  }, [])
  useEffect(() => {
    if (!intro) scrollTo(hash ? hash.slice(1) : activeTab === 'overview' ? 'home' : activeTab)
  }, [activeTab, intro, hash])

  return (
    <div className={`sp ${intro ? 'is-intro' : ''}`}>
      {intro && <Intro onDone={finish} />}
      <header className="sp-nav">
        <button onClick={() => { setActiveTab('overview'); scrollTo('home') }}>ANSIYA KH</button>
        <nav>{links.map(l => <button key={l} onClick={() => { setActiveTab(l); scrollTo(l) }}>{l}</button>)}</nav>
      </header>
      <main>
        <div id="home" className="sp-hero">
          <h1>PORTFOLIO</h1>
          <div className="sp-portrait"><img src={portrait} width={1672} height={941} alt="Portrait of Ansiya K H" /></div>
          <div className="sp-caption">
            <p className="sp-role">Python Full Stack Developer</p>
            <h2>Hi, I’m <em>Ansiya</em></h2>
            <div className="sp-hero-actions">
              <button
                type="button"
                className="sp-pill sp-pill-primary"
                onClick={() => { setActiveTab('projects'); scrollTo('projects') }}
              >
                View my projects →
              </button>
              {/* <a className="sp-pill" href={cv} download>Download CV ↓</a> */}
            </div>
          </div>
        </div>
        <About />
        <Skills />
        <section id="experience" className="sp-section">
          <h2>Experience</h2>
          <div className="sp-time">
            {jobs.map(([date, role, place], i) => (
              <motion.article key={role} initial="from" whileInView="to" viewport={{ once: true }}>
                <motion.i variants={{ from: { scaleX: 0 }, to: { scaleX: 1 } }} transition={{ duration: 0.8, delay: i * 0.5 }} />
                <small>{date}</small><h3>{role}</h3><p>{place}</p>
              </motion.article>
            ))}
          </div>
        </section>
        <section id="projects" className="sp-section">
          <ProjectCards />
        </section>
        <section id="contact" className="sp-section sp-contact">
          <div>
            <h2>Let’s talk.</h2>
            <p>Have a project in mind or just want to say hello?</p>
            <div className="sp-socials" aria-label="Social links">
              {contacts.filter(c => !c.download).map(({ label, href, Icon }) => (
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
          <ul>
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
                  <span>{text} {download ? '↓' : '↗'}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  )
}
