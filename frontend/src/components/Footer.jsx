import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import RevealText from './RevealText'

export default function Footer() {
  return (
    <footer className="site-footer">
      <motion.div
        className="footer-shell"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="section-label">FOOTER</div>

        <RevealText
          className="footer-title"
          lines={["Let's build", 'something solid.']}
        />

        <p className="footer-text">
          Full-stack developer focused on React, Django, APIs, and modern web
          application development.
        </p>

        <div className="footer-actions">
          <Link to="/contact" className="hero-btn">
            Contact me ↗
          </Link>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="outline-pill-btn"
          >
            View resume ↗
          </a>
        </div>

        <div className="footer-meta">
          <div className="footer-meta-block">
            <p className="footer-meta-label">Email</p>
            <a href="mailto:aakasharunjadhav@gmail.com">
              aakasharunjadhav@gmail.com
            </a>
          </div>

          <div className="footer-meta-block">
            <p className="footer-meta-label">Profiles</p>
            <div className="footer-meta-links">
              <a
                href="https://github.com/akashjadhav009"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
              <a
                href="https://linkedin.com/in/akash-jadhav-b728742b0/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div className="footer-meta-block">
            <p className="footer-meta-label">Location</p>
            <p>Pune, India</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Akash Jadhav</span>
          
        </div>
      </motion.div>
    </footer>
  )
}