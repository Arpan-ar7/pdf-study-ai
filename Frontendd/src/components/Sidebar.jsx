import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Sidebar.css'

export default function Sidebar({ active }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const studentLinks = [
    { to: '/dashboard', label: '📂 My Documents', key: 'dashboard' },
    { to: '/flashcards', label: '🃏 Flashcards', key: 'flashcards' },
    { to: '/quiz', label: '🧠 Quiz', key: 'quiz' },
    { to: '/chat', label: '💬 Chat with PDF', key: 'chat' },
  ]

  const adminLinks = [
    { to: '/admin', label: '📊 Overview', key: 'overview' },
    { to: '/admin?tab=users', label: '👥 Manage Users', key: 'users' },
    { to: '/admin?tab=documents', label: '📁 Documents', key: 'documents' },
  ]

  const links = user?.role === 'admin' ? adminLinks : studentLinks

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>PDF Study <span>AI</span></h2>
        {user?.role === 'admin' && (
          <span className="admin-badge">Admin</span>
        )}
      </div>

      <nav className="sidebar-nav">
        {links.map(link => (
          <Link
            key={link.key}
            to={link.to}
            className={`sidebar-link ${active === link.key ? 'active' : ''}`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="user-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="user-name">{user?.name}</p>
            <p className="user-role">{user?.role}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </aside>
  )
}