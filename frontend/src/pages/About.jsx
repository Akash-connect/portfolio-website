import { motion } from 'framer-motion'
import RevealText from '../components/RevealText'
import Footer from '../components/Footer'

export default function About() {
  return (
    <>
      <section className="page-section about-page">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          ABOUT
        </motion.div>

        <RevealText className="page-title" lines={['Software', 'developer.']} />

        <motion.p
          className="about-lead"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          I build full-stack web applications with React, Django, REST APIs, and
          database-driven systems, with a strong focus on clean architecture,
          practical functionality, and modern user experience.
        </motion.p>

        <motion.div
          className="about-actions"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="outline-pill-btn"
          >
            View resume ↗
          </a>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="about-card-label">PROFILE</p>
            <p className="about-card-text">
              I’m an early-career developer focused on building software that is
              practical, scalable, and easy to maintain. I enjoy working across
              frontend and backend, turning ideas into usable products.
            </p>
          </motion.div>

          <motion.div
            className="about-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="about-card-label">CORE FOCUS</p>
            <ul className="about-list">
              <li>React frontend development</li>
              <li>Django and REST API backend</li>
              <li>Database-driven applications</li>
              <li>Full-stack product development</li>
              <li>Clean UI and structured code</li>
            </ul>
          </motion.div>

          <motion.div
            className="about-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="about-card-label">WHAT I BUILD</p>
            <p className="about-card-text">
              I build dashboards, admin systems, portfolio platforms, API-based
              web apps, job workflow tools, data-driven interfaces, and backend
              systems that solve real user problems.
            </p>
          </motion.div>

          <motion.div
            className="about-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="about-card-label">CURRENT GOAL</p>
            <p className="about-card-text">
              I’m actively looking for software developer, Python backend, and
              full-stack opportunities where I can contribute, keep learning, and
              grow into a stronger engineer through real product work.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  )
}