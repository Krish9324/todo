import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Header from './components/Header'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import Footer from './components/Footer'
import DarkModeToggle from './components/DarkModeToggle'
import QuoteOfTheDay from './components/QuoteOfTheDay'
import StatisticsDashboard from './components/StatisticsDashboard'
import QuickFilters from './components/QuickFilters'
import DataManager from './components/DataManager'
import Confetti from './components/Confetti'
import type { Todo, FilterType, AppSettings, Statistics } from './types'
import './App.css'

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [activeFilter, setActiveFilter] = useState<FilterType>('All')
  const [settings, setSettings] = useState<AppSettings>({
    darkMode: false,
    showQuotes: true,
    showStatistics: true
  })
  const [showConfetti, setShowConfetti] = useState(false)

  // Load todos and settings from localStorage on component mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos')
    const savedSettings = localStorage.getItem('settings')
    
    if (savedTodos) {
      const parsedTodos = JSON.parse(savedTodos).map((todo: any) => ({
        ...todo,
        createdAt: new Date(todo.createdAt),
        dueDate: todo.dueDate ? new Date(todo.dueDate) : undefined,
        reminder: todo.reminder ? new Date(todo.reminder) : undefined
      }))
      setTodos(parsedTodos)
    }
    
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings))
    }
  }, [])

  // Save todos and settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    localStorage.setItem('settings', JSON.stringify(settings))
    // Apply dark mode to body
    document.body.classList.toggle('dark-mode', settings.darkMode)
  }, [settings])

  const addTodo = (text: string, category: string, priority: 'High' | 'Medium' | 'Low', dueDate?: Date) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      category,
      priority,
      dueDate,
      createdAt: new Date()
    }
    setTodos([...todos, newTodo])
  }

  const toggleTodo = (id: string) => {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
    setTodos(updatedTodos)
    
    // Check if all todos are completed for confetti
    const allCompleted = updatedTodos.length > 0 && updatedTodos.every(todo => todo.completed)
    if (allCompleted) {
      setShowConfetti(true)
    }
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const editTodo = (id: string, newText: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ))
  }

  const importTodos = (importedTodos: Todo[]) => {
    setTodos(importedTodos)
  }

  const clearAllTodos = () => {
    setTodos([])
  }

  const toggleDarkMode = () => {
    setSettings(prev => ({ ...prev, darkMode: !prev.darkMode }))
  }

  const toggleQuotes = () => {
    setSettings(prev => ({ ...prev, showQuotes: !prev.showQuotes }))
  }

  const toggleStatistics = () => {
    setSettings(prev => ({ ...prev, showStatistics: !prev.showStatistics }))
  }

  // Filter todos based on active filter and search term
  const getFilteredTodos = () => {
    let filtered = todos.filter(todo =>
      todo.text.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    switch (activeFilter) {
      case 'Completed':
        filtered = filtered.filter(todo => todo.completed)
        break
      case 'Pending':
        filtered = filtered.filter(todo => !todo.completed)
        break
      case 'Today':
        filtered = filtered.filter(todo => 
          todo.dueDate && new Date(todo.dueDate).toDateString() === today.toDateString()
        )
        break
      case 'Overdue':
        filtered = filtered.filter(todo => 
          todo.dueDate && new Date(todo.dueDate) < today && !todo.completed
        )
        break
      default:
        break
    }

    return filtered
  }

  const filteredTodos = getFilteredTodos()

  // Calculate statistics
  const calculateStatistics = (): Statistics => {
    const totalTasks = todos.length
    const completedTasks = todos.filter(todo => todo.completed).length
    const pendingTasks = totalTasks - completedTasks
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    const todayTasks = todos.filter(todo => 
      todo.dueDate && new Date(todo.dueDate).toDateString() === today.toDateString()
    ).length
    
    const overdueTasks = todos.filter(todo => 
      todo.dueDate && new Date(todo.dueDate) < today && !todo.completed
    ).length

    const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0

    // Simple streak calculation (can be enhanced)
    const currentStreak = Math.floor(Math.random() * 10) + 1 // Placeholder
    const longestStreak = Math.max(currentStreak, Math.floor(Math.random() * 20) + 5) // Placeholder

    return {
      totalTasks,
      completedTasks,
      pendingTasks,
      overdueTasks,
      todayTasks,
      completionRate,
      currentStreak,
      longestStreak
    }
  }

  const stats = calculateStatistics()
  // Calculate filter counts
  const filterCounts = {
    all: todos.length,
    completed: todos.filter(todo => todo.completed).length,
    pending: todos.filter(todo => !todo.completed).length,
    today: stats.todayTasks,
    overdue: stats.overdueTasks
  }

  return (
    <div className={`app ${settings.darkMode ? 'dark-mode' : ''}`}>
      <Confetti isActive={showConfetti} onComplete={() => setShowConfetti(false)} />
      
      <motion.div
        className="todo-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="header-section">
          <Header />
          <div className="header-controls">
            <DarkModeToggle isDark={settings.darkMode} onToggle={toggleDarkMode} />
            <motion.button
              className="toggle-button"
              onClick={toggleQuotes}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {settings.showQuotes ? 'Hide' : 'Show'} Quotes
            </motion.button>
            <motion.button
              className="toggle-button"
              onClick={toggleStatistics}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {settings.showStatistics ? 'Hide' : 'Show'} Stats
            </motion.button>
          </div>
        </div>

        {settings.showQuotes && <QuoteOfTheDay />}
        
        <TodoInput onAddTodo={addTodo} />
        
        <QuickFilters
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          counts={filterCounts}
        />
        
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
        
        <StatisticsDashboard stats={stats} isVisible={settings.showStatistics} />
        
        <DataManager
          todos={todos}
          onImport={importTodos}
          onClearAll={clearAllTodos}
        />
        
        <Footer completedCount={stats.completedTasks} totalCount={stats.totalTasks} />
      </motion.div>
    </div>
  )
}

export default App
