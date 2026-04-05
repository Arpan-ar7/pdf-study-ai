import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import Sidebar from '../components/Sidebar'
import './Quiz.css'

const MOCK_QUIZ = [
  {
    id: 1,
    question: 'What is React primarily used for?',
    options: ['Database management', 'Building user interfaces', 'Server-side scripting', 'Network requests'],
    answer: 'Building user interfaces'
  },
  {
    id: 2,
    question: 'Which hook manages state in React?',
    options: ['useEffect', 'useRef', 'useState', 'useContext'],
    answer: 'useState'
  },
  {
    id: 3,
    question: 'What does JSX stand for?',
    options: ['JavaScript XML', 'Java Syntax Extension', 'JSON XML', 'JavaScript Extra'],
    answer: 'JavaScript XML'
  },
  {
    id: 4,
    question: 'What is Node.js?',
    options: ['A frontend framework', 'A database', 'A JS runtime for server-side', 'A CSS library'],
    answer: 'A JS runtime for server-side'
  },
  {
    id: 5,
    question: 'What type of database is MongoDB?',
    options: ['Relational', 'NoSQL', 'Graph', 'Key-Value only'],
    answer: 'NoSQL'
  },
]

export default function Quiz() {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState(null)
  const [answered, setAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const q = MOCK_QUIZ[current]

  const handleSelect = (option) => {
    if (answered) return
    setSelected(option)
    setAnswered(true)
    if (option === q.answer) setScore(s => s + 1)
  }

  const handleNext = () => {
    if (current + 1 >= MOCK_QUIZ.length) {
      setDone(true)
    } else {
      setCurrent(c => c + 1)
      setSelected(null)
      setAnswered(false)
    }
  }

  const handleRestart = () => {
    setCurrent(0)
    setSelected(null)
    setAnswered(false)
    setScore(0)
    setDone(false)
  }

  const getClass = (option) => {
    if (!answered) return 'option'
    if (option === q.answer) return 'option correct'
    if (option === selected) return 'option wrong'
    return 'option'
  }

  return (
    <div className="page-layout">
      <Sidebar active="quiz" />
      <main className="page-main">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>

          <div className="page-header">
            <h1>Quiz Mode</h1>
            <p>Test your knowledge from your uploaded material</p>
          </div>

          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key="result" className="result-box"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}>
                <div className="result-emoji">
                  {score >= 4 ? '🏆' : score >= 2 ? '👍' : '😅'}
                </div>
                <h2>Quiz Complete!</h2>
                <p className="result-score">{score} / {MOCK_QUIZ.length}</p>
                <p className="result-msg">
                  {score >= 4 ? 'Excellent work!' : score >= 2 ? 'Good effort!' : 'Keep practicing!'}
                </p>
                <div className="result-actions">
                  <button onClick={handleRestart} className="btn-restart">🔄 Restart</button>
                  <button onClick={() => { setCurrent(0); setSelected(null); setAnswered(false); setScore(0); setDone(false) }}
                    className="btn-review">Review Again</button>
                </div>
              </motion.div>
            ) : (
              <motion.div key={current} className="quiz-box"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}>

                {/* Progress */}
                <div className="quiz-progress">
                  <div className="quiz-progress-bar">
                    <motion.div className="quiz-progress-fill"
                      animate={{ width: `${((current + 1) / MOCK_QUIZ.length) * 100}%` }} />
                  </div>
                </div>

                <div className="quiz-meta">
                  <span>Question {current + 1} of {MOCK_QUIZ.length}</span>
                  <span className="quiz-score">Score: {score}</span>
                </div>

                <h2 className="quiz-question">{q.question}</h2>

                <div className="options">
                  {q.options.map(option => (
                    <motion.button
                      key={option}
                      className={getClass(option)}
                      onClick={() => handleSelect(option)}
                      whileTap={{ scale: 0.98 }}
                    >
                      {option}
                    </motion.button>
                  ))}
                </div>

                {answered && (
                  <motion.div
                    className={`feedback ${selected === q.answer ? 'feedback-correct' : 'feedback-wrong'}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}>
                    {selected === q.answer ? '✅ Correct!' : `❌ Correct: ${q.answer}`}
                  </motion.div>
                )}

                {answered && (
                  <motion.button className="btn-next" onClick={handleNext}
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    {current + 1 >= MOCK_QUIZ.length ? 'See Results 🎯' : 'Next →'}
                  </motion.button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>
      </main>
    </div>
  )
}