import { motion } from 'framer-motion'
import type { IconType } from 'react-icons'
import {
  FaAws,
  FaBrain,
  FaCloud,
  FaCubes,
  FaDatabase,
  FaFileLines,
  FaLayerGroup,
  FaMagnifyingGlass,
  FaNetworkWired,
  FaPlug,
  FaRocket,
  FaServer,
  FaSitemap,
} from 'react-icons/fa6'
import {
  SiCss,
  SiDjango,
  SiDocker,
  SiFlask,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiGunicorn,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiPostman,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRender,
  SiSqlite,
  SiTypescript,
  SiVite,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { MonitorSmartphone } from 'lucide-react'
import { skillCategories } from '../data/skills'
import type { SkillIconKey } from '../data/skills'
import './Skills.css'

const iconMap: Record<SkillIconKey, IconType | typeof MonitorSmartphone> = {
  python: SiPython,
  javascript: SiJavascript,
  typescript: SiTypescript,
  html: SiHtml5,
  css: SiCss,
  django: SiDjango,
  drf: FaServer,
  flask: SiFlask,
  rest: FaNetworkWired,
  jwt: SiJsonwebtokens,
  apiintegration: FaPlug,
  react: SiReact,
  vite: SiVite,
  responsive: MonitorSmartphone,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  sqlite: SiSqlite,
  sql: FaDatabase,
  nosql: FaCubes,
  dbdesign: FaSitemap,
  rag: FaBrain,
  semantic: FaMagnifyingGlass,
  vector: FaLayerGroup,
  docintel: FaFileLines,
  gemini: SiGooglegemini,
  git: SiGit,
  github: SiGithub,
  docker: SiDocker,
  postman: SiPostman,
  vscode: VscVscode,
  gunicorn: SiGunicorn,
  render: SiRender,
  aws: FaAws,
  cloud: FaCloud,
  deploy: FaRocket,
}

export function Skills() {
  const [backend, frontend, databases, apis, tools, cloud] = skillCategories

  return (
    <motion.section
      id="skills"
      className="sp-section sk"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <div className="sk-ambient" aria-hidden="true" />

      <div className="sk-head">
        <div>
          <p className="sp-eyebrow">Technical Craft</p>
          <h2>
            Skills &amp; <em>Technologies</em>
          </h2>
        </div>
        <p className="sk-sub">
          An editorial overview of the stack behind my full-stack work — anchored by Python, Django, React, and TypeScript, with active AWS learning clearly separated.
        </p>
      </div>

      <div className="sk-bento">
        {/* 01 — Backend Development (Hero Dark Panel) */}
        {backend && (
          <motion.article
            className="sk-panel sk-backend"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className="sk-accent-line" aria-hidden="true" />
            <div className="sk-panel-meta">
              <span className="sk-num">{backend.number} — Backend</span>
              <span className="sk-focus-label">Primary Focus</span>
            </div>
            <h3>{backend.title}</h3>
            <p className="sk-desc">{backend.description}</p>

            <div className="sk-spotlight-grid">
              {backend.items
                .filter((i) => i.featured)
                .map((item) => {
                  const Icon = iconMap[item.icon]
                  return (
                    <div key={item.name} className="sk-spotlight">
                      <span className="sk-spotlight-icon" aria-hidden="true">
                        <Icon size={34} />
                      </span>
                      <div className="sk-spotlight-copy">
                        <strong>{item.name}</strong>
                        {item.subtitle && <small>{item.subtitle}</small>}
                      </div>
                    </div>
                  )
                })}
            </div>

            <ul className="sk-inline-list">
              {backend.items
                .filter((i) => !i.featured)
                .map((item) => {
                  const Icon = iconMap[item.icon]
                  return (
                    <li key={item.name} className="sk-inline-item">
                      <span className="sk-tech-icon" aria-hidden="true">
                        <Icon size={20} />
                      </span>
                      <span>{item.name}</span>
                    </li>
                  )
                })}
            </ul>
          </motion.article>
        )}

        {/* 02 — Frontend Development (Warm Sand Panel) */}
        {frontend && (
          <motion.article
            className="sk-panel sk-frontend"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className="sk-accent-line" aria-hidden="true" />
            <div className="sk-panel-meta">
              <span className="sk-num">{frontend.number} — Frontend</span>
            </div>
            <h3>{frontend.title}</h3>
            <p className="sk-desc">{frontend.description}</p>

            <div className="sk-fe-featured">
              {frontend.items
                .filter((i) => i.featured)
                .map((item) => {
                  const Icon = iconMap[item.icon]
                  return (
                    <div key={item.name} className="sk-fe-hero-item">
                      <span className="sk-fe-icon" aria-hidden="true">
                        <Icon size={28} />
                      </span>
                      <div>
                        <strong>{item.name}</strong>
                        {item.subtitle && <small>{item.subtitle}</small>}
                      </div>
                    </div>
                  )
                })}
            </div>

            <ul className="sk-fe-rest">
              {frontend.items
                .filter((i) => !i.featured)
                .map((item) => {
                  const Icon = iconMap[item.icon]
                  return (
                    <li key={item.name} className="sk-row-item">
                      <span className="sk-tech-icon" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      <span>{item.name}</span>
                    </li>
                  )
                })}
            </ul>
          </motion.article>
        )}

        {/* 03 — Database & Data (Clean Editorial Ivory Column) */}
        {databases && (
          <motion.article
            className="sk-panel sk-databases"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className="sk-accent-line" aria-hidden="true" />
            <div className="sk-panel-meta">
              <span className="sk-num">{databases.number} — Data</span>
            </div>
            <h3>{databases.title}</h3>
            <p className="sk-desc">{databases.description}</p>

            <ul className="sk-divider-list">
              {databases.items.map((item) => {
                const Icon = iconMap[item.icon]
                return (
                  <li key={item.name} className="sk-row-item">
                    <span className="sk-tech-icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <span>{item.name}</span>
                  </li>
                )
              })}
            </ul>
          </motion.article>
        )}

        {/* 04 — APIs & Authentication (Soft Sage Surface) */}
        {apis && (
          <motion.article
            className="sk-panel sk-apis"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className="sk-accent-line" aria-hidden="true" />
            <div className="sk-panel-meta">
              <span className="sk-num">{apis.number} — Integration</span>
            </div>
            <h3>{apis.title}</h3>
            <p className="sk-desc">{apis.description}</p>

            <ul className="sk-divider-list">
              {apis.items.map((item) => {
                const Icon = iconMap[item.icon]
                return (
                  <li key={item.name} className="sk-row-item">
                    <span className="sk-tech-icon is-sage" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <span>{item.name}</span>
                  </li>
                )
              })}
            </ul>
          </motion.article>
        )}

        {/* 05 — Development Tools (Sand Editorial Column) */}
        {tools && (
          <motion.article
            className="sk-panel sk-tools"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className="sk-accent-line" aria-hidden="true" />
            <div className="sk-panel-meta">
              <span className="sk-num">{tools.number} — Workflow</span>
            </div>
            <h3>{tools.title}</h3>
            <p className="sk-desc">{tools.description}</p>

            <ul className="sk-tools-grid">
              {tools.items.map((item) => {
                const Icon = iconMap[item.icon]
                return (
                  <li key={item.name} className="sk-tool-item">
                    <span className="sk-tech-icon" aria-hidden="true">
                      <Icon size={22} />
                    </span>
                    <span>{item.name}</span>
                  </li>
                )
              })}
            </ul>
          </motion.article>
        )}

        {/* 06 — Cloud & Learning (Wide Dashed Band, Explicitly Marked) */}
        {cloud && (
          <motion.article
            className="sk-panel sk-cloud"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <div className="sk-cloud-lead">
              <div className="sk-panel-meta">
                <span className="sk-num">{cloud.number} — Cloud</span>
                <span className="sk-learning-tag">Currently Learning</span>
              </div>
              <h3>{cloud.title}</h3>
              <p className="sk-desc">{cloud.description}</p>
            </div>

            <ul className="sk-cloud-list">
              {cloud.items.map((item) => {
                const Icon = iconMap[item.icon]
                return (
                  <li key={item.name} className="sk-cloud-item">
                    <span className="sk-cloud-icon" aria-hidden="true">
                      <Icon size={24} />
                    </span>
                    <span>{item.name}</span>
                  </li>
                )
              })}
            </ul>
          </motion.article>
        )}
      </div>
    </motion.section>
  )
}
