import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaEdit, FaTrash, FaCheck, FaTimes } from 'react-icons/fa'
import type { Todo } from '../types'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, newText: string) => void
}

const TodoItem = ({ todo, onToggle, onDelete, onEdit }: TodoItemProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isEditing])

  const handleEdit = () => {
    if (editText.trim() && editText !== todo.text) {
      onEdit(todo.id, editText.trim())
    }
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditText(todo.text)
    setIsEditing(false)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEdit()
    } else if (e.key === 'Escape') {
      handleCancel()
    }
  }

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Personal': '#3b82f6',
      'Work': '#10b981',
      'Urgent': '#ef4444',
      'Shopping': '#f59e0b',
      'Health': '#8b5cf6'
    }
    return colors[category] || '#6b7280'
  }

  const isOverdue = (dueDate: Date) => {
    return new Date(dueDate) < new Date()
  }

  const formatDueDate = (dueDate: Date) => {
    const date = new Date(dueDate)
    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    if (date.toDateString() === today.toDateString()) {
      return 'Today'
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow'
    } else {
      return date.toLocaleDateString()
    }
  }

  return (
    <motion.div
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      layout
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="todo-content">
        <motion.button
          className={`checkbox ${todo.completed ? 'checked' : ''}`}
          onClick={() => onToggle(todo.id)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {todo.completed && <FaCheck />}
        </motion.button>

        <div className="todo-text-container">
          {isEditing ? (
            <input
              ref={inputRef}
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyPress}
              onBlur={handleEdit}
              className="edit-input"
              maxLength={100}
            />
          ) : (
            <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
              {todo.text}
            </span>
          )}
          
          <div className="todo-badges">
            <span
              className="category-badge"
              style={{ backgroundColor: getCategoryColor(todo.category) }}
            >
              {todo.category}
            </span>
            <span className={`priority-badge ${todo.priority.toLowerCase()}`}>
              {todo.priority}
            </span>
            {todo.dueDate && (
              <span className={`due-date ${isOverdue(todo.dueDate) ? 'overdue' : ''}`}>
                {formatDueDate(todo.dueDate)}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="todo-actions">
        {!isEditing ? (
          <>
            <motion.button
              className="action-button edit"
              onClick={() => setIsEditing(true)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaEdit />
            </motion.button>
            <motion.button
              className="action-button delete"
              onClick={() => onDelete(todo.id)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaTrash />
            </motion.button>
          </>
        ) : (
          <>
            <motion.button
              className="action-button save"
              onClick={handleEdit}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaCheck />
            </motion.button>
            <motion.button
              className="action-button cancel"
              onClick={handleCancel}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaTimes />
            </motion.button>
          </>
        )}
      </div>
    </motion.div>
  )
}

export default TodoItem 