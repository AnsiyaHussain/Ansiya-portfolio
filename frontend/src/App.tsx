import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight, Github, Linkedin, Mail, MapPin, Download,
  Menu, X, Code2, Database, Server, Sparkles, ExternalLink
} from "lucide-react";
import { getProjects, Project } from "./api";

const skills = [
  { icon: Code2, title: "Backend", items: "Python · Django · Django REST Framework" },
  { icon: Server, title: "Frontend", items: "React · JavaScript · HTML5 · CSS3 · Bootstrap" },
  { icon: Database, title: "Data", items: "PostgreSQL · SQL · Database Design" },
  { icon: Sparkles, title: "Modern Stack", items: "REST APIs · Git · GitHub · AWS Fundamentals" }
];

function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    getProjects().then(setProjects);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site">
      <header className="nav">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span>AKH</span>
        </a>

        <button className="menu-btn" aria-label="Toggle navigation" onClick={() => setMenuOpen(v => !v)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["About", "Skills", "Projects", "Contact"].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
          <a className="nav-cta" href="/Ansiya_KH_Dubai_ATS_CV_2026.pdf" download onClick={closeMenu}>
            <Download size={16} /> CV
          </a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero section">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .6 }}
          >
            <p className="eyebrow">PYTHON FULL STACK DEVELOPER</p>
            <h1>Building clean, practical software that <em>works.</em></h1>
            <p className="hero-text">
              I’m Ansiya KH — a Python full-stack developer focused on Django,
              REST APIs, PostgreSQL and modern web applications. Open to relocating to Dubai.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">View Projects <ArrowUpRight size={17} /></a>
              <a className="button secondary" href="/Ansiya_KH_Dubai_ATS_CV_2026.pdf" download>
                Download CV <Download size={17} />
              </a>
            </div>
            <div className="availability">
              <span className="status-dot" /> Open to Junior Software Engineer / Python-Django opportunities
            </div>
          </motion.div>

          <motion.div
            className="hero-card"
            initial={{ opacity: 0, scale: .96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: .7, delay: .1 }}
          >
            <div className="code-window">
              <div className="window-bar"><i></i><i></i><i></i><span>developer.py</span></div>
              <pre>{`class Developer:
    focus = [
        "Python",
        "Django",
        "REST APIs",
        "PostgreSQL",
        "React"
    ]

    currently = [
        "AI integration",
        "AWS fundamentals"
    ]`}</pre>
            </div>
          </motion.div>
        </section>

        <section id="about" className="section split">
          <div>
            <p className="eyebrow">ABOUT</p>
            <h2>Software engineering with a product mindset.</h2>
          </div>
          <div className="section-copy">
            <p>
              I enjoy turning real requirements into reliable web applications —
              from database design and REST APIs to responsive interfaces and deployment preparation.
            </p>
            <p>
              My strongest experience is with Python and Django, and I’m currently
              strengthening React and AWS fundamentals while building more advanced projects.
            </p>
            <div className="location"><MapPin size={16} /> Kerala, India · Open to relocate to Dubai, UAE</div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-heading">
            <div><p className="eyebrow">CAPABILITIES</p><h2>Tools I build with.</h2></div>
          </div>
          <div className="skill-grid">
            {skills.map(({ icon: Icon, title, items }) => (
              <motion.div className="skill-card" key={title} whileHover={{ y: -4 }}>
                <Icon size={21} />
                <h3>{title}</h3>
                <p>{items}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <div className="section-heading">
            <div><p className="eyebrow">SELECTED WORK</p><h2>Projects that show how I think.</h2></div>
            <p>Real applications first. AI where it adds genuine product value.</p>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <motion.article
                className={index === 0 ? "project-card featured-project" : "project-card"}
                key={project.id}
                whileHover={{ y: -6 }}
                transition={{ duration: .2 }}
                onClick={() => setActiveProject(project)}
              >
                <div className="project-top">
                  <span className="project-number">0{index + 1}</span>
                  <ArrowUpRight size={19} />
                </div>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                </div>
                <div className="tags">
                  {project.tech_stack.slice(0, 6).map(tag => <span key={tag}>{tag}</span>)}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section principle">
          <div className="principle-card">
            <p className="eyebrow">BUILDING PHILOSOPHY</p>
            <h2>Simple interfaces. Strong foundations. Useful technology.</h2>
            <p>
              I care about maintainable code, clear APIs, thoughtful database design
              and products that solve a real problem.
            </p>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <p className="eyebrow">CONTACT</p>
          <h2>Have a role or project in mind?</h2>
          <p>I'm currently looking for junior software engineering opportunities, especially Python/Django roles.</p>
          <div className="contact-actions">
            <a className="button primary" href="mailto:ansiyahussain.dev@gmail.com"><Mail size={17} /> Email me</a>
            <a className="button secondary" href="https://www.linkedin.com/in/ansiya-k-h-9890a32ab/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
            <a className="button secondary" href="https://github.com/AnsiyaHussain" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Ansiya KH</span>
        <span>Python · Django · Full Stack</span>
      </footer>

      <AnimatePresence>
        {activeProject && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActiveProject(null)}>
            <motion.div className="project-modal" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} onClick={e => e.stopPropagation()}>
              <button className="close-modal" onClick={() => setActiveProject(null)} aria-label="Close"><X size={20}/></button>
              <p className="eyebrow">PROJECT</p>
              <h2>{activeProject.title}</h2>
              <p className="modal-description">{activeProject.description}</p>
              <div className="tags modal-tags">{activeProject.tech_stack.map(tag => <span key={tag}>{tag}</span>)}</div>
              <div className="modal-actions">
                {activeProject.github_url && <a className="button secondary" href={activeProject.github_url} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>}
                {activeProject.live_url && <a className="button primary" href={activeProject.live_url} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Live demo</a>}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
