import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import RevealText from './RevealText'

export default function HeroSection() {
  return (
    <section className="hero">
      <motion.div
        className="hero-tag"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        SOFTWARE DEVELOPER
      </motion.div>

      <RevealText
        className="hero-title"
        lines={['Building', 'modern', 'web apps.']}
      />

      <motion.p
        className="hero-text"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      >
        I build full-stack web applications using React, Django, REST APIs,
        and modern backend systems with a focus on clean UI and scalable code.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link to="/contact" className="hero-btn">
          Let’s talk ↗
        </Link>
      </motion.div>
    </section>
  )
}