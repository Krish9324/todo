import { motion, AnimatePresence } from 'framer-motion'
import { FaSearch } from 'react-icons/fa'
import TodoItem from './TodoItem'
import type { Todo } from '../types'

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, newText: string) => void
  searchTerm: string
  onSearchChange: (term: string) => void
}

const TodoList = ({ todos, onToggle, onDelete, onEdit, searchTerm, onSearchChange }: TodoListProps) => {
  return (
    <motion.div
      className="todo-list-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <div className="search-container">
        <div className="search-input-wrapper">
          <FaSearch className="search-icon" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search todos..."
            className="search-input"
          />
        </div>
      </div>

      <div className="todo-list">
        <AnimatePresence mode="popLayout">
          {todos.length === 0 ? (
            <motion.div
              className="empty-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <p>{searchTerm ? 'No todos found matching your search.' : 'No todos yet. Add one above!'}</p>
            </motion.div>
          ) : (
            todos.map((todo, index) => (
              <motion.div
                key={todo.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                layout
              >
                <TodoItem
                  todo={todo}
                  onToggle={onToggle}
                  onDelete={onDelete}
                  onEdit={onEdit}
                />
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default TodoList 