import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const validate = () => {
    if (!form.email || !form.password) { setError('All fields required.'); return false }
    if (!/\S+@\S+\.\S+/.test(form.email)) { setError('Enter valid email.'); return false }
    return true
  }

  const handleSubmit = async (e) => {
  e.preventDefault()
  if (!validate()) return
  setLoading(true)
  const result = await login(form.email, form.password)
  if (result.success) {
    navigate(result.role === 'admin' ? '/admin' : '/dashboard')
  } else {
    setError(result.message)
  }
  setLoading(false)
}

  return (
    <div className="auth-page">
      <div className="auth-grid" />
      <div className="auth-blob blob-1" />
      <div className="auth-blob blob-2" />

      <motion.div
        className="auth-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link to="/" className="auth-logo">PDF Study <span>AI</span></Link>
        <h2>Welcome back</h2>
        <p>Login to continue studying</p>

        {error && (
          <motion.div className="auth-error"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}>
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input type="text" name="email" value={form.email}
              onChange={handleChange} placeholder="you@example.com" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" value={form.password}
              onChange={handleChange} placeholder="••••••••" />
          </div>
          <motion.button type="submit" className="auth-btn"
            disabled={loading} whileTap={{ scale: 0.98 }}>
            {loading ? 'Logging in...' : 'Login'}
          </motion.button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </motion.div>
    </div>
  )
}