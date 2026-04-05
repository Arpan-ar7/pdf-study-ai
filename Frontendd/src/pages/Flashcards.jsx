import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import Sidebar from '../components/Sidebar'
import './Flashcards.css'

const MOCK_FLASHCARDS = [
  { id: 1, question: 'What is React?', answer: 'A JavaScript library for building user interfaces using components.' },
  { id: 2, question: 'What is useState?', answer: 'A React Hook that lets you add state to functional components.' },
  { id: 3, question: 'What is JSX?', answer: 'A syntax extension for JavaScript that looks like HTML, used in React.' },
  { id: 4, question: 'What is Node.js?', answer: 'A JavaScript runtime built on Chrome V8 engine for server-side code.' },
  { id: 5, question: 'What is MongoDB?', answer: 'A NoSQL database that stores data in flexible JSON-like documents.' },
  { id: 6, question: 'What is REST API?', answer: 'An architectural style for building web services using HTTP methods.' },
]

export default function Flashcards() {
  const [current, setCurrent] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const { id } = useParams()
  const { user } = useAuth()

  const card = MOCK_FLASHCARDS[current]

  const handlePrev = () => {
    setFlipped(false)
    setTimeout(() => setCurrent(p => (p === 0 ? MOCK_FLASHCARDS.length - 1 : p - 1)), 150)
  }

  const handleNext = () => {
    setFlipped(false)
    setTimeout(() => setCurrent(p => (p === MOCK_FLASHCARDS.length - 1 ? 0 : p + 1)), 150)
  }

  return (
    <div className="page-layout">
      <Sidebar active="flashcards" />
      <main className="page-main">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>

          <div className="page-header">
            <h1>Flashcards</h1>
            <p>Click the card to reveal the answer</p>
          </div>

          {/* Big Flashcard */}
          <div className="fc-hero">
            <motion.div
              className="fc-card"
              onClick={() => setFlipped(!flipped)}
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ duration: 0.5 }}
              style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
            >
              {/* Front */}
              <div className={`fc-face fc-front ${flipped ? 'hidden' : ''}`}>
                <span className="fc-label">Question {current + 1}</span>
                <p>{card.question}</p>
                <span className="fc-hint">Click to flip</span>
              </div>

              {/* Back */}
              <div className={`fc-face fc-back ${!flipped ? 'hidden' : ''}`}>
                <span className="fc-label">Answer</span>
                <p>{card.answer}</p>
              </div>
            </motion.div>

            {/* Navigation */}
            <div className="fc-nav">
              <button onClick={handlePrev} className="fc-btn">← Prev</button>
              <span className="fc-count">{current + 1} / {MOCK_FLASHCARDS.length}</span>
              <button onClick={handleNext} className="fc-btn">Next →</button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="fc-progress-wrap">
            <div className="fc-progress-bar">
              <motion.div
                className="fc-progress-fill"
                animate={{ width: `${((current + 1) / MOCK_FLASHCARDS.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <span>{Math.round(((current + 1) / MOCK_FLASHCARDS.length) * 100)}% complete</span>
          </div>

          {/* All Cards Grid */}
          <div className="section">
            <h2>All Flashcards</h2>
            <div className="fc-grid">
              {MOCK_FLASHCARDS.map((c, i) => (
                <motion.div
                  key={c.id}
                  className={`fc-mini ${i === current ? 'active' : ''}`}
                  onClick={() => { setCurrent(i); setFlipped(false) }}
                  whileHover={{ y: -3 }}
                >
                  <span className="fc-mini-num">Q{i + 1}</span>
                  <p>{c.question}</p>
                </motion.div>
              ))}
            </div>
          </div>

        </motion.div>
      </main>
    </div>
  )
}