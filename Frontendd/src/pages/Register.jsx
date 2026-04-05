import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const validate = () => {
    if (!form.name || !form.email || !form.password || !form.confirm) {
      setError('All fields required.'); return false
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setError('Enter valid email.'); return false
    }
    if (form.password.length < 6) {
      setError('Password min 6 characters.'); return false
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match.'); return false
    }
    return true
  }

  const handleSubmit = async (e) => {
  e.preventDefault()
  if (!validate()) return
  setLoading(true)
  const result = await register(form.name, form.email, form.password)
  if (result.success) {
    navigate('/dashboard')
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

      <motion.div className="auth-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}>

        <Link to="/" className="auth-logo">PDF Study <span>AI</span></Link>
        <h2>Create account</h2>
        <p>Start studying smarter today</p>

        {error && (
          <motion.div className="auth-error"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}>
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" name="name" value={form.name}
              onChange={handleChange} placeholder="John Doe" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="text" name="email" value={form.email}
              onChange={handleChange} placeholder="you@example.com" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" value={form.password}
              onChange={handleChange} placeholder="Min 6 characters" />
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input type="password" name="confirm" value={form.confirm}
              onChange={handleChange} placeholder="Re-enter password" />
          </div>
          <motion.button type="submit" className="auth-btn"
            disabled={loading} whileTap={{ scale: 0.98 }}>
            {loading ? 'Creating account...' : 'Create Account'}
          </motion.button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </motion.div>
    </div>
  )
}