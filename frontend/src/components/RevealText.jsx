import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const line = {
  hidden: { y: '110%' },
  show: {
    y: '0%',
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export default function RevealText({ lines = [], className = '' }) {
  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      animate="show"
    >
      {lines.map((text, index) => (
        <div className="reveal-line-wrap" key={index}>
          <motion.div className="reveal-line" variants={line}>
            {text}
          </motion.div>
        </div>
      ))}
    </motion.div>
  )
}