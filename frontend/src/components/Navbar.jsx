import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  return (
    <motion.header
      className="navbar"
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="logo"
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2 }}
      >
        akash.dev
      </motion.div>

      <nav className="nav-links">
        <NavLink to="/">HOME</NavLink>
        <NavLink to="/work">WORK</NavLink>
        <NavLink to="/about">ABOUT</NavLink>
        <NavLink to="/contact">CONTACT</NavLink>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="nav-resume-link"
        >
          RESUME ↗
        </a>
      </nav>

      <ThemeToggle />
    </motion.header>
  )
}