import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { skillsData } from '../data/skills'
import './Skills.css'

const categories = [...new Set(skillsData.map(s => s.category))]

export function Skills() {
  const [open, setOpen] = useState<string>(categories[0])
  return (
    <section id="skills" className="sp-section sk">
      <h2>Skills &amp; Technologies</h2>
      {categories.map((c, i) => (
        <div key={c} className={`sk-row ${open === c ? 'on' : ''}`} onPointerEnter={e => { if (e.pointerType === 'mouse') setOpen(c) }}>
          <button aria-expanded={open === c} onClick={() => setOpen(c)}>
            <small>0{i + 1}</small><h3>{c}</h3><span>{open === c ? '−' : '+'}</span>
          </button>
          <AnimatePresence initial={false}>
            {open === c && (
              <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.45 }} style={{ overflow: 'hidden' }}>
                <ul>
                  {skillsData.filter(s => s.category === c).map((s, n) => (
                    <motion.li key={s.name} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: n * 0.05 }}>{s.name}</motion.li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </section>
  )
}
