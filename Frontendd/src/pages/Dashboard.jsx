import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import Sidebar from '../components/Sidebar'
import './Dashboard.css'

const API = 'http://localhost:5000/api'

export default function Dashboard() {
  const [file, setFile] = useState(null)
  const [docs, setDocs] = useState([])
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [dragOver, setDragOver] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) { navigate('/login'); return }
    fetchDocs()
  }, [])

  const fetchDocs = async () => {
    try {
      const res = await axios.get(`${API}/documents/my`, {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      setDocs(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setFetching(false)
    }
  }

  const handleUpload = async () => {
    if (!file) return
    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      await axios.post(`${API}/documents/upload`, formData, {
        headers: {
          Authorization: `Bearer ${user.token}`,
          'Content-Type': 'multipart/form-data'
        }
      })
      setFile(null)
      fetchDocs()
    } catch (err) {
      alert('Upload failed')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this document?')) return
    try {
      await axios.delete(`${API}/documents/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` }
      })
      fetchDocs()
    } catch (err) {
      alert('Delete failed')
    }
  }

  return (
    <div className="page-layout">
      <Sidebar active="dashboard" />
      <main className="page-main">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="page-header">
            <h1>My Documents</h1>
            <p>Upload PDFs to generate flashcards, quizzes and chat with AI</p>
          </div>

          <div
            className={`upload-box ${dragOver ? 'drag-over' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => { e.preventDefault(); setDragOver(false); setFile(e.dataTransfer.files[0]) }}
          >
            <span className="upload-icon">📄</span>
            <p>Drag & drop your PDF here, or</p>
            <label className="upload-browse">
              Browse File
              <input type="file" accept=".pdf,.pptx" hidden
                onChange={(e) => setFile(e.target.files[0])} />
            </label>
            <span className="upload-hint">Supports PDF and PPTX</span>
          </div>

          <AnimatePresence>
            {file && (
              <motion.div className="file-preview"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}>
                <span>📎 {file.name}</span>
                <button onClick={handleUpload} disabled={loading} className="btn-upload">
                  {loading ? 'Uploading...' : 'Upload'}
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="section">
            <h2>Recent Uploads</h2>
            {fetching ? (
              <p className="muted">Loading...</p>
            ) : docs.length === 0 ? (
              <p className="muted">No documents yet. Upload one above!</p>
            ) : (
              <div className="doc-list">
                <AnimatePresence>
                  {docs.map((doc, i) => (
                    <motion.div key={doc._id} className="doc-item"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: i * 0.06 }}
                      whileHover={{ x: 3 }}>
                      <span className="doc-icon">📘</span>
                      <div className="doc-info">
                        <p className="doc-name">{doc.originalName}</p>
                        <p className="doc-date">{new Date(doc.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div className="doc-actions">
                        <Link to={`/flashcards/${doc._id}`} className="doc-btn">🃏 Flashcards</Link>
                        <Link to={`/quiz/${doc._id}`} className="doc-btn">🧠 Quiz</Link>
                        <Link to={`/chat/${doc._id}`} className="doc-btn">💬 Chat</Link>
                        <button onClick={() => handleDelete(doc._id)} className="doc-btn delete">🗑</button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </motion.div>
      </main>
    </div>
  )
}