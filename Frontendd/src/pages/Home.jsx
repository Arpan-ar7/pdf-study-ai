
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Home.css'

const fadeLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: (i) => ({
    opacity: 1, x: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' }
  })
}

const fadeRight = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1, x: 0,
    transition: { duration: 0.7, delay: 0.2, ease: 'easeOut' }
  }
}

export default function Home() {
  const features = [
    { icon: '📄', title: 'Upload PDF', desc: 'Upload any PDF or PPTX study material' },
    { icon: '🃏', title: 'AI Flashcards', desc: 'Instant flashcards from your content' },
    { icon: '🧠', title: 'Smart Quiz', desc: 'Test yourself with AI-generated quiz' },
    { icon: '💬', title: 'Chat with PDF', desc: 'Ask questions about your document' },
  ]

  return (
    <div className="home">
      <div className="home-grid" />

      {/* Navbar */}
      <nav className="home-nav">
        <div className="nav-logo">PDF Study <span>AI</span></div>
        <div className="nav-links">
          <Link to="/login" className="nav-btn outline">Login</Link>
          <Link to="/register" className="nav-btn filled">Get Started</Link>
        </div>
      </nav>

      {/* Hero Split Layout */}
      <div className="home-hero">
        {/* Left Side */}
        <div className="hero-left">
          <motion.div
            className="badge"
            variants={fadeLeft} initial="hidden"
            animate="visible" custom={0}
          >
            <span className="dot" /> AI-Powered Study Tool
          </motion.div>

          <motion.h1
            variants={fadeLeft} initial="hidden"
            animate="visible" custom={1}
          >
            Study Smarter.<br />
            <span className="gradient-text">Not Harder.</span>
          </motion.h1>

          <motion.p
            variants={fadeLeft} initial="hidden"
            animate="visible" custom={2}
          >
            Upload your PDFs and get instant AI-generated flashcards,
            quizzes and chat with your documents in real time.
          </motion.p>

          <motion.div
            className="hero-cta"
            variants={fadeLeft} initial="hidden"
            animate="visible" custom={3}
          >
            <Link to="/register" className="cta-primary">🚀 Start Studying Free</Link>
            <Link to="/login" className="cta-secondary">Login →</Link>
          </motion.div>

          {/* Social proof */}
          <motion.div
            className="social-proof"
            variants={fadeLeft} initial="hidden"
            animate="visible" custom={4}
          >
            <div className="avatars">
              {['A', 'B', 'R', 'S', 'K'].map((l, i) => (
                <div key={i} className="avatar">{l}</div>
              ))}
            </div>
            <p>Loved by <strong>1,000+</strong> students</p>
          </motion.div>
        </div>

        {/* Right Side - App Mockup */}
        <motion.div
          className="hero-right"
          variants={fadeRight}
          initial="hidden"
          animate="visible"
        >
          <div className="mockup-card">
            <div className="mockup-header">
              <div className="mockup-dots">
                <span /><span /><span />
              </div>
              <p>PDF Study AI — Dashboard</p>
            </div>

            <div className="mockup-body">
              {/* Upload area */}
              <div className="mockup-upload">
                <span>📄</span>
                <p>Drop your PDF here</p>
              </div>

              {/* Mini flashcards */}
              <div className="mockup-section-title">Recent Flashcards</div>
              <div className="mockup-cards">
                {[
                  { q: 'What is React?', a: 'A JS library for UI' },
                  { q: 'What is Node.js?', a: 'JS runtime environment' },
                  { q: 'What is MongoDB?', a: 'NoSQL database' },
                ].map((c, i) => (
                  <div key={i} className="mockup-flashcard">
                    <span className="mf-q">Q: {c.q}</span>
                    <span className="mf-a">A: {c.a}</span>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="mockup-stats">
                <div className="mockup-stat">
                  <strong>12</strong>
                  <span>Flashcards</span>
                </div>
                <div className="mockup-stat">
                  <strong>8</strong>
                  <span>Quiz Questions</span>
                </div>
                <div className="mockup-stat">
                  <strong>100%</strong>
                  <span>AI Powered</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Features Section */}
      <div className="home-features">
        <h2>Everything you need to ace your exams</h2>
        <div className="features-grid">
          {features.map((f, i) => (
            <motion.div
              key={i}
              className="feature-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
            >
              <span className="feature-icon">{f.icon}</span>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="home-footer">
        © 2026 PDF Study AI · Built with React & Gemini AI
      </div>
    </div>
  )
}