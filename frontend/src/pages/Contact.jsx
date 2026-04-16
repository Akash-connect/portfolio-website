import { useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'
import RevealText from '../components/RevealText'
import Footer from '../components/Footer'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export default function Contact() {
  const [formData, setFormData] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setSuccessMessage('')
    setErrorMessage('')

    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage('Name, email, and message are required.')
      return
    }

    try {
      setLoading(true)
      await axios.post('http://127.0.0.1:8000/api/contact/', formData)
      setSuccessMessage('Message sent successfully.')
      setFormData(initialForm)
    } catch (error) {
      console.error(error)
      setErrorMessage('Failed to send message. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <section className="page-section contact-page premium-contact-page">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          CONTACT
        </motion.div>

        <RevealText
          className="page-title big-contact-title"
          lines={['Say hi.', 'Let’s talk ↗']}
        />

        <motion.p
          className="contact-lead"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        >
          Want to discuss a project, role, collaboration, or opportunity? Send a
          message and I’ll get back to you.
        </motion.p>

        <div className="contact-grid">
          <motion.div
            className="contact-info-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="about-card-label">DIRECT</p>

            <div className="contact-meta-block">
              <p className="contact-meta-title">Email</p>
              <a href="mailto:aakasharunjadhav@gmail.com" className="contact-meta-link">
                aakasharunjadhav@gmail.com
              </a>
            </div>

            <div className="contact-meta-block">
              <p className="contact-meta-title">Location</p>
              <p className="contact-meta-text">Pune, India</p>
            </div>

            <div className="contact-meta-block">
              <p className="contact-meta-title">Profiles</p>
              <div className="contact-socials">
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
          </motion.div>

          <motion.form
            className="contact-form-card"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project, role, or message topic"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
              />
            </div>

            {successMessage && <p className="form-success">{successMessage}</p>}
            {errorMessage && <p className="form-error">{errorMessage}</p>}

            <button type="submit" className="hero-btn form-submit-btn" disabled={loading}>
              {loading ? 'Sending...' : 'Send message ↗'}
            </button>
          </motion.form>
        </div>
      </section>

      <Footer />
    </>
  )
}