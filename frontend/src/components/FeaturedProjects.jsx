import { useEffect, useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import RevealText from './RevealText'

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export default function FeaturedProjects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    axios
      .get('http://127.0.0.1:8000/api/projects/')
      .then((response) => {
        const featuredProjects = response.data
          .filter((project) => project.featured)
          .slice(0, 3)

        setProjects(featuredProjects)
        setLoading(false)
      })
      .catch((err) => {
        console.error(err)
        setError('Failed to load featured projects.')
        setLoading(false)
      })
  }, [])

  return (
    <section className="home-section">
      <motion.div
        className="section-label"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.5 }}
      >
        FEATURED WORK
      </motion.div>

      <RevealText className="section-title" lines={['Selected', 'projects.']} />

      <motion.p
        className="section-copy"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        A focused set of projects that show my ability to build full-stack
        applications, backend systems, and practical software products.
      </motion.p>

      {loading && <p className="section-copy">Loading featured projects...</p>}
      {error && <p className="section-copy">{error}</p>}

      {!loading && !error && (
        <motion.div
          className="featured-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {projects.length === 0 ? (
            <p className="section-copy">No featured projects found.</p>
          ) : (
            projects.map((project) => (
              <motion.article
                key={project.id}
                className="featured-card"
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ duration: 0.25 }}
              >
                <div className="featured-card-top">
                  <span className="featured-card-number">
                    {String(project.order).padStart(2, '0')}
                  </span>
                  <h3 className="featured-card-title">{project.title}</h3>
                </div>

                {project.subtitle && (
                  <p className="featured-card-subtitle">{project.subtitle}</p>
                )}

                <p className="featured-card-description">
                  {project.description}
                </p>

                {project.tech_stack && (
                  <p className="featured-card-stack">
                    <strong>Stack:</strong> {project.tech_stack}
                  </p>
                )}

                <div className="featured-card-links">
                  {project.live_link && (
                    <a href={project.live_link} target="_blank" rel="noreferrer">
                      Live ↗
                    </a>
                  )}
                  {project.github_link && (
                    <a href={project.github_link} target="_blank" rel="noreferrer">
                      GitHub ↗
                    </a>
                  )}
                </div>
              </motion.article>
            ))
          )}
        </motion.div>
      )}

      <motion.div
        className="section-footer-link-wrap"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link to="/work" className="outline-pill-btn">
          View all projects ↗
        </Link>
      </motion.div>
    </section>
  )
}