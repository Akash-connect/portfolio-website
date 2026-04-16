import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import RevealText from '../components/RevealText'

export default function NotFound() {
  return (
    <section className="notfound-page">
      <div className="outline-number">404</div>

      <div className="notfound-content">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          404 ERROR
        </motion.div>

        <RevealText className="page-title" lines={['Nothing', 'here.']} />

        <motion.p
          className="page-text"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          The page you are trying to open does not exist.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link to="/" className="hero-btn">
            Back home ↗
          </Link>
        </motion.div>
      </div>
    </section>
  )
}