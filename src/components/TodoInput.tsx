import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaPlus, FaCalendar, FaFlag } from 'react-icons/fa'

interface TodoInputProps {
  onAddTodo: (text: string, category: string, priority: 'High' | 'Medium' | 'Low', dueDate?: Date) => void
}

const TodoInput = ({ onAddTodo }: TodoInputProps) => {
  const [text, setText] = useState('')
  const [category, setCategory] = useState('Personal')
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium')
  const [dueDate, setDueDate] = useState('')
  const [showAdvanced, setShowAdvanced] = useState(false)

  const categories = ['Personal', 'Work', 'Urgent', 'Shopping', 'Health']
  const priorities = ['High', 'Medium', 'Low']

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (text.trim()) {
      const parsedDueDate = dueDate ? new Date(dueDate) : undefined
      onAddTodo(text.trim(), category, priority, parsedDueDate)
      setText('')
      setDueDate('')
    }
  }

  return (
    <motion.div
      className="todo-input-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <form onSubmit={handleSubmit} className="todo-form">
        <div className="input-group">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What needs to be done?"
            className="todo-input"
            maxLength={100}
          />
          
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="category-select"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          
          <motion.button
            type="submit"
            className="add-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={!text.trim()}
          >
            <FaPlus />
          </motion.button>
        </div>

        <motion.div
          className="advanced-options"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: showAdvanced ? 'auto' : 0, opacity: showAdvanced ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="advanced-inputs">
            <div className="input-field">
              <FaFlag className="input-icon" />
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as 'High' | 'Medium' | 'Low')}
                className="priority-select"
              >
                {priorities.map(pri => (
                  <option key={pri} value={pri}>{pri} Priority</option>
                ))}
              </select>
            </div>
            
            <div className="input-field">
              <FaCalendar className="input-icon" />
              <input
                type="datetime-local"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="due-date-input"
                min={new Date().toISOString().slice(0, 16)}
              />
            </div>
          </div>
        </motion.div>

        <motion.button
          type="button"
          className="advanced-toggle"
          onClick={() => setShowAdvanced(!showAdvanced)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {showAdvanced ? 'Hide' : 'Show'} Advanced Options
        </motion.button>
      </form>
    </motion.div>
  )
}

export default TodoInput 