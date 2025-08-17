import { motion } from 'framer-motion'
import { FaList, FaCheckCircle, FaClock, FaCalendarDay, FaExclamationTriangle } from 'react-icons/fa'
import type { FilterType } from '../types'

interface QuickFiltersProps {
  activeFilter: FilterType
  onFilterChange: (filter: FilterType) => void
  counts: {
    all: number
    completed: number
    pending: number
    today: number
    overdue: number
  }
}

const QuickFilters = ({ activeFilter, onFilterChange, counts }: QuickFiltersProps) => {
  const filters = [
    { type: 'All' as FilterType, icon: FaList, label: 'All', count: counts.all },
    { type: 'Completed' as FilterType, icon: FaCheckCircle, label: 'Done', count: counts.completed },
    { type: 'Pending' as FilterType, icon: FaClock, label: 'Pending', count: counts.pending },
    { type: 'Today' as FilterType, icon: FaCalendarDay, label: 'Today', count: counts.today },
    { type: 'Overdue' as FilterType, icon: FaExclamationTriangle, label: 'Overdue', count: counts.overdue }
  ]

  return (
    <motion.div
      className="quick-filters"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="filters-container">
        {filters.map((filter, index) => {
          const Icon = filter.icon
          const isActive = activeFilter === filter.type
          
          return (
            <motion.button
              key={filter.type}
              className={`filter-button ${isActive ? 'active' : ''}`}
              onClick={() => onFilterChange(filter.type)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Icon />
              <span className="filter-label">{filter.label}</span>
              <span className="filter-count">{filter.count}</span>
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}

export default QuickFilters 