export interface Todo {
  id: string
  text: string
  completed: boolean
  category: string
  createdAt: Date
  dueDate?: Date
  priority: 'High' | 'Medium' | 'Low'
  reminder?: Date
}

export type FilterType = 'All' | 'Completed' | 'Pending' | 'Today' | 'Overdue'

export interface AppSettings {
  darkMode: boolean
  showQuotes: boolean
  showStatistics: boolean
}

export interface Statistics {
  totalTasks: number
  completedTasks: number
  pendingTasks: number
  overdueTasks: number
  todayTasks: number
  completionRate: number
  currentStreak: number
  longestStreak: number
} 