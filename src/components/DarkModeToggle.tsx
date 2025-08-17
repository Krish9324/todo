import { motion } from 'framer-motion'
import { FaSun, FaMoon } from 'react-icons/fa'

interface DarkModeToggleProps {
  isDark: boolean
  onToggle: () => void
}

const DarkModeToggle = ({ isDark, onToggle }: DarkModeToggleProps) => {
  return (
    <motion.button
      className="dark-mode-toggle"
      onClick={onToggle}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, rotate: -180 }}
      animate={{ opacity: 1, rotate: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="toggle-icon"
        animate={{ rotate: isDark ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {isDark ? <FaSun /> : <FaMoon />}
      </motion.div>
    </motion.button>
  )
}

export default DarkModeToggle 