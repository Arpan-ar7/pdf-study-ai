import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import Sidebar from '../components/Sidebar'
import './Chat.css'

const MOCK_RESPONSES = [
  "Based on your document, React is a JavaScript library for building user interfaces using a component-based approach.",
  "According to the material, Node.js is a JavaScript runtime built on Chrome's V8 engine that allows running JS on the server.",
  "The document explains that MongoDB stores data in flexible JSON-like documents making it ideal for modern applications.",
  "From your PDF, REST API stands for Representational State Transfer and uses HTTP methods like GET, POST, PUT, DELETE.",
  "The study material covers JWT authentication which uses tokens to securely transmit information between parties.",
]

export default function Chat() {
  const [messages, setMessages] = useState([
    { id: 1, role: 'ai', text: '👋 Hi! I am your PDF Study AI assistant. Ask me anything about your uploaded document!' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)
  const { user } = useAuth()

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return
    const userMsg = { id: Date.now(), role: 'user', text: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    setTimeout(() => {
      const aiMsg = {
        id: Date.now() + 1,
        role: 'ai',
        text: MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)]
      }
      setMessages(prev => [...prev, aiMsg])
      setLoading(false)
    }, 1200)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="page-layout">
      <Sidebar active="chat" />
      <main className="page-main chat-main">
        <motion.div className="chat-wrapper"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}>

          <div className="page-header">
            <h1>Chat with PDF</h1>
            <p>Ask anything about your uploaded document</p>
          </div>

          {/* Doc selector */}
          <div className="chat-doc-bar">
            <span>📄 Active Document:</span>
            <select>
              <option>React Notes.pdf</option>
              <option>Node.js Basics.pdf</option>
              <option>MongoDB Guide.pdf</option>
            </select>
          </div>

          {/* Chat window */}
          <div className="chat-window">
            <div className="chat-messages">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  className={`chat-msg ${msg.role}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="msg-avatar">
                    {msg.role === 'ai' ? '🤖' : user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="msg-bubble">{msg.text}</div>
                </motion.div>
              ))}

              {loading && (
                <div className="chat-msg ai">
                  <div className="msg-avatar">🤖</div>
                  <div className="msg-bubble typing">
                    <span /><span /><span />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="chat-input">
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask something about your PDF... (Enter to send)"
                rows={1}
              />
              <button onClick={handleSend} disabled={!input.trim() || loading}>
                Send ➤
              </button>
            </div>
          </div>

        </motion.div>
      </main>
    </div>
  )
}