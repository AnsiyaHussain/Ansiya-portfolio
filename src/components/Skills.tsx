import { motion } from 'framer-motion'
import type { IconType } from 'react-icons'
import {
  FaAws,
  FaBrain,
  FaCloud,
  FaDatabase,
  FaFileLines,
  FaKey,
  FaLayerGroup,
  FaMagnifyingGlass,
  FaRocket,
  FaServer,
  FaSitemap,
} from 'react-icons/fa6'
import {
  SiCss,
  SiDjango,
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
  rest: FaKey,
  jwt: SiJsonwebtokens,
  react: SiReact,
  vite: SiVite,
  responsive: MonitorSmartphone,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  sqlite: SiSqlite,
  sql: FaDatabase,
  dbdesign: FaSitemap,
  rag: FaBrain,
  semantic: FaMagnifyingGlass,
  vector: FaLayerGroup,
  docintel: FaFileLines,
  gemini: SiGooglegemini,
  git: SiGit,
  github: SiGithub,
  postman: SiPostman,
  vscode: VscVscode,
  gunicorn: SiGunicorn,
  aws: FaAws,
  cloud: FaCloud,
  deploy: FaRocket,
}

export function Skills() {
  const coreGroups = skillCategories.filter((g) => !g.isLearning)

  return (
    <motion.section
      id="skills"
      className="sp-section sk"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <div className="sk-head">
        <div>
          <p className="sp-eyebrow">Technical Stack</p>
          <h2>Skills &amp; Technologies</h2>
        </div>
        <p className="sk-sub">
          Languages, frameworks, databases, AI exploration, and tooling across full-stack development — with active AWS Cloud learning clearly set apart below.
        </p>
      </div>

      <div className="sk-grid">
        {coreGroups.map((group, idx) => (
          <motion.article
            key={group.id}
            className="sk-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: (idx % 3) * 0.05 }}
          >
            <div className="sk-panel-head">
              <span className="sk-num">0{idx + 1}</span>
            </div>
            <h3>{group.title}</h3>
            <p className="sk-desc">{group.description}</p>

            <ul className="sk-list">
              {group.items.map((item) => {
                const Icon = iconMap[item.icon]
                return (
                  <li key={item.name} className="sk-item">
                    <span className="sk-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span className="sk-name">{item.name}</span>
                  </li>
                )
              })}
            </ul>
          </motion.article>
        ))}
      </div>
    </motion.section>
  )
}
