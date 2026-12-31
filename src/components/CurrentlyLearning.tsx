import { motion } from 'framer-motion'
import { FaAws, FaCloud, FaRocket } from 'react-icons/fa6'
import './CurrentlyLearning.css'

const topics = [
  {
    Icon: FaAws,
    title: 'AWS Cloud Fundamentals',
    description: 'Core cloud concepts, shared responsibility, IAM basics, and navigating the AWS ecosystem.',
  },
  {
    Icon: FaCloud,
    title: 'Cloud Infrastructure',
    description: 'Understanding compute, storage, networking, and environment separation for reliable apps.',
  },
  {
    Icon: FaRocket,
    title: 'Application Deployment',
    description: 'Exploring practical workflows for deploying and hosting Python/Django and frontend applications.',
  },
]

export function CurrentlyLearning() {
  return (
    <motion.section
      id="learning"
      className="sp-section cl"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <div className="cl-head">
        <div>
          <p className="sp-eyebrow">Ongoing Growth</p>
          <h2>Currently Learning</h2>
        </div>
        <div className="cl-focus-pill">
          <FaAws size={20} aria-hidden="true" />
          <span>AWS Cloud</span>
          <small>In progress</small>
        </div>
      </div>

      <p className="cl-intro">
        Alongside my core Python, Django, and React stack, I am currently studying AWS Cloud technologies to strengthen how I deploy and host full-stack applications. These are active learning topics — not certified or production work experience.
      </p>

      <div className="cl-grid">
        {topics.map(({ Icon, title, description }, index) => (
          <motion.article
            key={title}
            className="cl-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
          >
            <div className="cl-card-top">
              <span className="cl-num">0{index + 1}</span>
              <span className="cl-card-icon" aria-hidden="true">
                <Icon size={18} />
              </span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
          </motion.article>
        ))}
      </div>
    </motion.section>
  )
}
