import { motion } from 'framer-motion'
import { FaLinkedin, FaGithub } from 'react-icons/fa'

interface FooterProps {
  completedCount: number
  totalCount: number
}

const Footer = ({ completedCount, totalCount }: FooterProps) => {
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      {/* Progress Section */}
      <div className="progress-container">
        <div className="progress-text">
          <span className="progress-numbers">
            {completedCount} of {totalCount} tasks completed
          </span>
          <span className="progress-percentage">{percentage}%</span>
        </div>
        
        <div className="progress-bar-container">
          <motion.div
            className="progress-bar"
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.8, delay: 0.5 }}
          />
        </div>
      </div>

      {/* Social Links Section */}
      <div className="social-section">
        <div className="social-buttons">
          <motion.a
            href="https://www.linkedin.com/in/krish-rajendra-menath-69240225b"
            target="_blank"
            rel="noopener noreferrer"
            className="social-button linkedin"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <FaLinkedin />
            <span>View my LinkedIn</span>
          </motion.a>
          
          <motion.a
            href="https://github.com/Krish9324/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-button github"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <FaGithub />
            <span>View my GitHub</span>
          </motion.a>
        </div>
      </div>

      {totalCount === 0 && (
        <div className="footer-message">
          Start adding tasks to see your progress!
        </div>
      )}
    </motion.footer>
  )
}

export default Footer 