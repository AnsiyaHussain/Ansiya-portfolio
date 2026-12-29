import { motion } from 'framer-motion'
import './About.css'

const lines = [<>I turn ideas into <em>working products</em>,</>, <>from database architecture to the </>, <>interfaces people actually use.</>]
const facts = [
  ['Full Stack', 'Development'],
  ['Python', 'Backend Expertise'],
  ['React', 'Frontend Development'],
]
export function About() {
  return (
    <motion.section id="about" className="sp-section ab" initial="from" whileInView="to" viewport={{ once: true, amount: 0.3 }}>
      <p className="ab-label">About me</p>
      <p className="ab-big">
        {lines.map((line, i) => (
          <span key={i}>
            <motion.span variants={{ from: { y: '110%' }, to: { y: 0 } }} transition={{ duration: 0.8, delay: i * 0.18 }}>{line}</motion.span>
          </span>
        ))}
      </p>
      <div className="ab-facts">
        {facts.map(([n, t]) => <div key={t}><b>{n}</b>{t}</div>)}
      </div>
      <a className="sp-pill" href={`${import.meta.env.BASE_URL}Ansiya_K_H_CV.pdf`} download>Download My CV ↓</a>
    </motion.section>
  )
}
