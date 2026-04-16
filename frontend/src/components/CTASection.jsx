import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import RevealText from './RevealText'

export default function CTASection() {
  return (
    <section className="cta-section">
      <motion.div
        className="cta-shell"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="section-label">LET’S BUILD</div>

        <RevealText
          className="cta-title"
          lines={['Need a developer', 'for your next build?']}
        />

        <p className="cta-text">
          I’m open to software developer, Python backend, full-stack, and
          early-career engineering opportunities where I can contribute and grow.
        </p>

        <Link to="/contact" className="hero-btn">
          Let’s talk ↗
        </Link>
      </motion.div>
    </section>
  )
}