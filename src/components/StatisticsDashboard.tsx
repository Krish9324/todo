import { motion } from 'framer-motion'
import { FaChartBar, FaFire, FaTrophy, FaCalendarCheck } from 'react-icons/fa'
import type { Statistics } from '../types'

interface StatisticsDashboardProps {
  stats: Statistics
  isVisible: boolean
}

const StatisticsDashboard = ({ stats, isVisible }: StatisticsDashboardProps) => {
  if (!isVisible) return null

  return (
    <motion.div
      className="statistics-dashboard"
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="stats-header">
        <FaChartBar />
        <h3>Your Progress</h3>
      </div>

      <div className="stats-grid">
        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="stat-icon">
            <FaCalendarCheck />
          </div>
          <div className="stat-content">
            <span className="stat-number">{stats.completedTasks}</span>
            <span className="stat-label">Completed</span>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="stat-icon pending">
            <FaChartBar />
          </div>
          <div className="stat-content">
            <span className="stat-number">{stats.pendingTasks}</span>
            <span className="stat-label">Pending</span>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="stat-icon streak">
            <FaFire />
          </div>
          <div className="stat-content">
            <span className="stat-number">{stats.currentStreak}</span>
            <span className="stat-label">Day Streak</span>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="stat-icon trophy">
            <FaTrophy />
          </div>
          <div className="stat-content">
            <span className="stat-number">{stats.longestStreak}</span>
            <span className="stat-label">Best Streak</span>
          </div>
        </motion.div>
      </div>

      <div className="progress-section">
        <div className="progress-header">
          <span>Completion Rate</span>
          <span>{Math.round(stats.completionRate)}%</span>
        </div>
        <div className="progress-bar-container">
          <motion.div
            className="progress-bar-fill"
            initial={{ width: 0 }}
            animate={{ width: `${stats.completionRate}%` }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </div>
      </div>

      {stats.overdueTasks > 0 && (
        <motion.div
          className="overdue-warning"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <span className="warning-icon">⚠️</span>
          <span>{stats.overdueTasks} task{stats.overdueTasks !== 1 ? 's' : ''} overdue</span>
        </motion.div>
      )}
    </motion.div>
  )
}

export default StatisticsDashboard 