import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa'

interface Quote {
  text: string
  author: string
}

const QuoteOfTheDay = () => {
  const [quote, setQuote] = useState<Quote | null>(null)
  const [loading, setLoading] = useState(true)

  // Fallback quotes in case API fails
  const fallbackQuotes: Quote[] = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
    { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
    { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
    { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
    { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
    { text: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs" }
  ]

  useEffect(() => {
    const fetchQuote = async () => {
      try {
        // Try to fetch from a free quote API
        const response = await fetch('https://api.quotable.io/random?tags=success|motivation')
        if (response.ok) {
          const data = await response.json()
          setQuote({ text: data.content, author: data.author })
        } else {
          throw new Error('API failed')
        }
      } catch (error) {
        // Use fallback quotes
        const randomQuote = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)]
        setQuote(randomQuote)
      } finally {
        setLoading(false)
      }
    }

    fetchQuote()
  }, [])

  if (loading) {
    return (
      <motion.div
        className="quote-container"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="quote-loading">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="loading-spinner"
          />
          <span>Loading inspiration...</span>
        </div>
      </motion.div>
    )
  }

  if (!quote) return null

  return (
    <motion.div
      className="quote-container"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="quote-content"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <FaQuoteLeft className="quote-icon left" />
        <div className="quote-text">
          <p>{quote.text}</p>
          <span className="quote-author">— {quote.author}</span>
        </div>
        <FaQuoteRight className="quote-icon right" />
      </motion.div>
    </motion.div>
  )
}

export default QuoteOfTheDay 