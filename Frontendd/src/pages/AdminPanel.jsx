import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import Sidebar from '../components/Sidebar'
import './AdminPanel.css'


const MOCK_USERS = [
  { id: 1, name: 'Arpan Kumar', email: 'arpan@gmail.com', role: 'student', docs: 5, status: 'Active' },
  { id: 2, name: 'Rahul Mehta', email: 'rahul@gmail.com', role: 'student', docs: 3, status: 'Active' },
  { id: 3, name: 'Priya Patel', email: 'priya@gmail.com', role: 'student', docs: 7, status: 'Inactive' },
  { id: 4, name: 'Sneha Joshi', email: 'sneha@gmail.com', role: 'student', docs: 2, status: 'Active' },
]

const MOCK_DOCS = [
  { id: 1, name: 'React Notes.pdf', owner: 'Arpan Kumar', size: '1.2 MB', date: '10 Mar 2026' },
  { id: 2, name: 'Node.js Basics.pdf', owner: 'Rahul Mehta', size: '0.8 MB', date: '11 Mar 2026' },
  { id: 3, name: 'MongoDB Guide.pdf', owner: 'Priya Patel', size: '2.1 MB', date: '12 Mar 2026' },
]

export default function AdminPanel() {
  const [tab, setTab] = useState('overview')
  const [users, setUsers] = useState(MOCK_USERS)
  const [search, setSearch] = useState('')
  const { user } = useAuth()
  const navigate = useNavigate()

//   useEffect(() => {
//     if (!user) navigate('/login')
//     if (user?.role !== 'admin') navigate('/dashboard')
//   }, [])

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="page-layout">
      {/* Admin Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <h2>PDF Study <span>AI</span></h2>
          <span className="admin-badge">Admin</span>
        </div>

        <nav className="sidebar-nav">
          {['overview', 'users', 'documents'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`sidebar-link ${tab === t ? 'active' : ''}`}
            >
              {t === 'overview' ? '📊 Overview' : t === 'users' ? '👥 Manage Users' : '📁 Documents'}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-user">
            <div className="user-avatar">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="user-name">{user?.name}</p>
              <p className="user-role">Admin</p>
            </div>
          </div>
          <button onClick={() => { logout(); navigate('/login') }} className="logout-btn">
            Logout
          </button>
        </div>
      </aside>

      <main className="page-main">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>

          <div className="page-header">
            <h1>Admin Panel</h1>
            <p>Manage users and documents across the platform</p>
          </div>

          {/* OVERVIEW */}
          {tab === 'overview' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="stats-grid">
                {[
                  { icon: '👥', value: users.length, label: 'Total Users' },
                  { icon: '📄', value: MOCK_DOCS.length, label: 'Total Documents' },
                  { icon: '✅', value: users.filter(u => u.status === 'Active').length, label: 'Active Users' },
                  { icon: '🃏', value: 24, label: 'Flashcard Sets' },
                ].map((s, i) => (
                  <motion.div key={i} className="stat-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -3 }}>
                    <span className="stat-icon">{s.icon}</span>
                    <div>
                      <p className="stat-value">{s.value}</p>
                      <p className="stat-label">{s.label}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="section">
                <h2>Recent Users</h2>
                <table className="admin-table">
                  <thead>
                    <tr><th>Name</th><th>Email</th><th>Documents</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {users.slice(0, 3).map(u => (
                      <tr key={u.id}>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td>{u.docs}</td>
                        <td><span className={`badge ${u.status === 'Active' ? 'badge-green' : 'badge-red'}`}>{u.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="section" style={{ marginTop: '24px' }}>
                <h2>Recent Documents</h2>
                <table className="admin-table">
                  <thead>
                    <tr><th>File</th><th>Owner</th><th>Size</th><th>Date</th></tr>
                  </thead>
                  <tbody>
                    {MOCK_DOCS.map(d => (
                      <tr key={d.id}>
                        <td>📄 {d.name}</td>
                        <td>{d.owner}</td>
                        <td>{d.size}</td>
                        <td>{d.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {/* USERS */}
          {tab === 'users' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <input className="search-input" type="text"
                placeholder="🔍 Search by name or email..."
                value={search} onChange={e => setSearch(e.target.value)} />
              <table className="admin-table">
                <thead>
                  <tr><th>Name</th><th>Email</th><th>Role</th><th>Docs</th><th>Status</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan="6" style={{ textAlign: 'center', color: '#cbd5e1', padding: '24px' }}>No users found</td></tr>
                  ) : (
                    filtered.map(u => (
                      <tr key={u.id}>
                        <td><strong>{u.name}</strong></td>
                        <td>{u.email}</td>
                        <td><span className="badge badge-blue">{u.role}</span></td>
                        <td>{u.docs}</td>
                        <td><span className={`badge ${u.status === 'Active' ? 'badge-green' : 'badge-red'}`}>{u.status}</span></td>
                        <td><button className="btn-delete" onClick={() => setUsers(users.filter(x => x.id !== u.id))}>🗑 Remove</button></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </motion.div>
          )}

          {/* DOCUMENTS */}
          {tab === 'documents' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <table className="admin-table">
                <thead>
                  <tr><th>File Name</th><th>Uploaded By</th><th>Size</th><th>Date</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {MOCK_DOCS.map(d => (
                    <tr key={d.id}>
                      <td>📄 {d.name}</td>
                      <td>{d.owner}</td>
                      <td>{d.size}</td>
                      <td>{d.date}</td>
                      <td><button className="btn-delete">🗑 Delete</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}

        </motion.div>
      </main>
    </div>
  )
}