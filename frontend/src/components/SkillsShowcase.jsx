import { useEffect, useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'
import RevealText from './RevealText'

const listVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.06,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export default function SkillsShowcase() {
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    axios
      .get('http://127.0.0.1:8000/api/skills/')
      .then((response) => {
        setSkills(response.data)
        setLoading(false)
      })
      .catch((err) => {
        console.error(err)
        setError('Failed to load skills.')
        setLoading(false)
      })
  }, [])

  return (
    <section className="home-section skills-section">
      <motion.div
        className="section-label"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.5 }}
      >
        STACK
      </motion.div>

      <RevealText className="section-title" lines={['Tools', '& skills.']} />

      <motion.p
        className="section-copy"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        Technologies I use to build modern frontend interfaces, backend APIs,
        database-driven applications, and deployable software products.
      </motion.p>

      {loading && <p className="section-copy">Loading skills...</p>}
      {error && <p className="section-copy">{error}</p>}

      {!loading && !error && (
        <motion.div
          className="skills-pills"
          variants={listVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {skills.length === 0 ? (
            <p className="section-copy">No skills found.</p>
          ) : (
            skills.map((skill) => (
              <motion.div
                className="skill-pill"
                key={skill.id}
                variants={itemVariants}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
              >
                {skill.name}
              </motion.div>
            ))
          )}
        </motion.div>
      )}
    </section>
  )
}