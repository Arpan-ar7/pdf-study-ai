import { createContext, useState, useContext } from 'react'
import axios from 'axios'

const AuthContext = createContext()

const API = 'http://localhost:5000/api'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('user')) || null
  )

  const login = async (email, password) => {
    try {
      const res = await axios.post(`${API}/auth/login`, { email, password })
      setUser(res.data)
      localStorage.setItem('user', JSON.stringify(res.data))
      return { success: true, role: res.data.role }
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Login failed' }
    }
  }

  const register = async (name, email, password) => {
    try {
      const res = await axios.post(`${API}/auth/register`, { name, email, password })
      setUser(res.data)
      localStorage.setItem('user', JSON.stringify(res.data))
      return { success: true }
    } catch (err) {
      return { success: false, message: err.response?.data?.message || 'Registration failed' }
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}