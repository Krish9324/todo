import { motion } from 'framer-motion'

const Header = () => {
  return (
    <motion.header
      className="header"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
    >
      <motion.h1
        className="app-title"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        ✨ Advanced Todo App
      </motion.h1>
    </motion.header>
  )
}

export default Header 