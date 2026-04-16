import { useEffect, useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'
import RevealText from '../components/RevealText'

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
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

export default function Work() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    axios
      .get('http://127.0.0.1:8000/api/projects/')
      .then((response) => {
        setProjects(response.data)
        setLoading(false)
      })
      .catch((err) => {
        console.error(err)
        setError('Failed to load projects.')
        setLoading(false)
      })
  }, [])

  return (
    <section className="page-section">
      <motion.div
        className="section-label"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        WORK
      </motion.div>

      <RevealText className="page-title" lines={['Selected', 'projects.']} />

      <motion.p
        className="page-text"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        A collection of my featured software development projects.
      </motion.p>

      {loading && <p className="page-text">Loading projects...</p>}
      {error && <p className="page-text">{error}</p>}

      {!loading && !error && (
        <motion.div
          className="projects-list"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {projects.length === 0 ? (
            <p className="page-text">No projects found.</p>
          ) : (
            projects.map((project) => (
              <motion.div
                className="project-card"
                key={project.id}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ duration: 0.25 }}
              >
                <div className="project-top">
                  <h2 className="project-title">{project.title}</h2>
                  <span className="project-order">
                    {String(project.order).padStart(2, '0')}
                  </span>
                </div>

                {project.subtitle && (
                  <p className="project-subtitle">{project.subtitle}</p>
                )}

                <p className="project-description">{project.description}</p>

                {project.tech_stack && (
                  <p className="project-stack">
                    <strong>Tech Stack:</strong> {project.tech_stack}
                  </p>
                )}

                <div className="project-links">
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
              </motion.div>
            ))
          )}
        </motion.div>
      )}
    </section>
  )
}