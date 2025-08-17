import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ConfettiPiece {
  id: number
  x: number
  y: number
  rotation: number
  color: string
  size: number
}

interface ConfettiProps {
  isActive: boolean
  onComplete?: () => void
}

const Confetti = ({ isActive, onComplete }: ConfettiProps) => {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([])

  const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd']

  useEffect(() => {
    if (isActive) {
      // Create confetti pieces
      const newPieces: ConfettiPiece[] = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * window.innerWidth,
        y: -20,
        rotation: Math.random() * 360,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 10 + 5
      }))

      setPieces(newPieces)

      // Clean up after animation
      const timer = setTimeout(() => {
        setPieces([])
        onComplete?.()
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [isActive, onComplete])

  return (
    <AnimatePresence>
      {isActive && (
        <div className="confetti-container">
          {pieces.map((piece) => (
            <motion.div
              key={piece.id}
              className="confetti-piece"
              style={{
                left: piece.x,
                backgroundColor: piece.color,
                width: piece.size,
                height: piece.size,
                borderRadius: piece.size / 2
              }}
              initial={{
                y: piece.y,
                rotate: piece.rotation,
                opacity: 1
              }}
              animate={{
                y: window.innerHeight + 100,
                rotate: piece.rotation + 360,
                opacity: [1, 1, 0]
              }}
              transition={{
                duration: 3,
                ease: "easeOut",
                opacity: { duration: 3, times: [0, 0.8, 1] }
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  )
}

export default Confetti 