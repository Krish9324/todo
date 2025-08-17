import { motion } from 'framer-motion'
import { FaDownload, FaUpload, FaTrash } from 'react-icons/fa'
import type { Todo } from '../types'

interface DataManagerProps {
  todos: Todo[]
  onImport: (todos: Todo[]) => void
  onClearAll: () => void
}

const DataManager = ({ todos, onImport, onClearAll }: DataManagerProps) => {
  const exportTodos = () => {
    const dataStr = JSON.stringify(todos, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `todos-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const importTodos = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string
        const importedTodos = JSON.parse(content)
        
        // Validate the imported data
        if (Array.isArray(importedTodos)) {
          const validTodos = importedTodos.filter(todo => 
            todo.id && todo.text && typeof todo.completed === 'boolean'
          )
          
          if (validTodos.length > 0) {
            // Convert date strings back to Date objects
            const processedTodos = validTodos.map(todo => ({
              ...todo,
              createdAt: new Date(todo.createdAt),
              dueDate: todo.dueDate ? new Date(todo.dueDate) : undefined,
              reminder: todo.reminder ? new Date(todo.reminder) : undefined
            }))
            
            onImport(processedTodos)
            alert(`Successfully imported ${processedTodos.length} todos!`)
          } else {
            alert('No valid todos found in the file.')
          }
        } else {
          alert('Invalid file format. Please select a valid JSON file.')
        }
      } catch (error) {
        alert('Error reading file. Please make sure it\'s a valid JSON file.')
      }
    }
    reader.readAsText(file)
    
    // Reset the input
    event.target.value = ''
  }

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to delete all todos? This action cannot be undone.')) {
      onClearAll()
    }
  }

  return (
    <motion.div
      className="data-manager"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <div className="data-manager-header">
        <h4>Data Management</h4>
      </div>
      
      <div className="data-actions">
        <motion.button
          className="data-button export"
          onClick={exportTodos}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={todos.length === 0}
        >
          <FaDownload />
          <span>Export</span>
        </motion.button>

        <div className="import-wrapper">
          <input
            type="file"
            accept=".json"
            onChange={importTodos}
            id="import-input"
            style={{ display: 'none' }}
          />
          <motion.label
            htmlFor="import-input"
            className="data-button import"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaUpload />
            <span>Import</span>
          </motion.label>
        </div>

        <motion.button
          className="data-button clear"
          onClick={handleClearAll}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={todos.length === 0}
        >
          <FaTrash />
          <span>Clear All</span>
        </motion.button>
      </div>

      <div className="data-info">
        <span>Total todos: {todos.length}</span>
        <span>Last backup: {new Date().toLocaleDateString()}</span>
      </div>
    </motion.div>
  )
}

export default DataManager 