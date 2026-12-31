import { motion } from 'framer-motion'
import { Briefcase, Compass, Globe, MapPin } from 'lucide-react'
import './About.css'

const statusItems = [
  {
    Icon: MapPin,
    label: 'Location',
    value: 'Based in Kerala, India',
  },
  {
    Icon: Briefcase,
    label: 'Freelance & Remote',
    value: 'Open to freelance opportunities and suitable remote projects',
  },
  {
    Icon: Compass,
    label: 'UAE Opportunities',
    value: 'Actively seeking Python / Django Full Stack Developer roles in the UAE',
  },
  {
    Icon: Globe,
    label: 'Relocation',
    value: 'Open to relocation to the UAE',
  },
]

const highlights = [
  {
    title: 'Backend focused',
    description: 'Python, Django, REST APIs and database design.',
  },
  {
    title: 'Full-stack mindset',
    description: 'Building complete applications, from backend to frontend.',
  },
  {
    title: 'Exploring AI',
    description: 'RAG, document intelligence and semantic search.',
  },
  {
    title: 'Always learning',
    description: 'Improving through hands-on projects and continuous learning.',
  },
]

export function About() {
  return (
    <motion.section
      id="about"
      className="sp-section ab"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <div className="ab-grid">
        <div className="ab-story">
          <p className="sp-eyebrow">About me</p>
          <h2>
            Building practical software with <em>clarity</em> and care.
          </h2>
          <p className="ab-lead">
            I’m <strong>Ansiya Hussain</strong>, a Python Full Stack Developer who enjoys turning ideas into practical, well-crafted web applications.
          </p>
          <p className="ab-body">
            I completed my <strong>B.Voc in Software Development in 2023</strong> and focus on Python, Django, Django REST Framework, React and PostgreSQL. I enjoy working across the stack — from designing database structures and developing REST APIs to building responsive, intuitive user interfaces.
          </p>
          <p className="ab-body">
            My work includes <strong>Cicada Rise</strong>, an e-commerce platform with an integrated ERP dashboard and WhatsApp ordering, and <strong>DocuMind AI</strong>, a document intelligence application exploring AI-powered document search and question answering using RAG.
          </p>
          <p className="ab-body">
            I approach development with curiosity, thoughtful problem-solving and attention to detail. I’m always looking to strengthen my skills, explore better solutions and build reliable software that makes a meaningful difference to the people who use it.
          </p>

          <div className="ab-actions">
            <a className="sp-pill sp-pill-primary" href="#contact">
              Discuss an opportunity →
            </a>
            <a className="sp-pill" href={`${import.meta.env.BASE_URL}Ansiya_K_H_CV.pdf`} download>
              Download CV ↓
            </a>
          </div>
        </div>

        <aside className="ab-status" aria-label="Current availability and location">
          <div className="ab-status-head">
            <span className="ab-dot" aria-hidden="true" />
            <p className="sp-eyebrow">Current Status</p>
          </div>
          <h3>Available for full-stack roles &amp; collaborations</h3>
          <ul className="ab-status-list">
            {statusItems.map(({ Icon, label, value }) => (
              <li key={label}>
                <span className="ab-status-icon" aria-hidden="true">
                  <Icon size={16} />
                </span>
                <div>
                  <small>{label}</small>
                  <p>{value}</p>
                </div>
              </li>
            ))}
          </ul>
          <a className="ab-status-link" href="#contact">
            Send a role or project enquiry <span aria-hidden="true">→</span>
          </a>
        </aside>
      </div>

      <div className="ab-more">
        <p className="sp-eyebrow ab-more-label">A Little More About Me</p>
        <div className="ab-more-grid">
          {highlights.map((item, idx) => (
            <motion.div
              key={item.title}
              className="ab-more-item"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <span className="ab-more-num">0{idx + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
