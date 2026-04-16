import { motion } from 'framer-motion'

export default function IntroStrip() {
  return (
    <section className="intro-strip">
      <motion.div
        className="intro-strip-inner"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="intro-strip-label">PROFILE</p>
        <h2 className="intro-strip-text">
          Full-stack developer building scalable web applications with React,
          Django, REST APIs, and clean backend architecture.
        </h2>
      </motion.div>
    </section>
  )
}