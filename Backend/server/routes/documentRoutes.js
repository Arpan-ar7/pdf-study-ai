const express = require('express')
const router = express.Router()
const multer = require('multer')
const path = require('path')
const {
  uploadDocument,
  getMyDocuments,
  getAllDocuments,
  deleteDocument,
  saveFlashcards,
  saveQuizzes
} = require('../controllers/documentController')
const { protect, adminOnly } = require('../middleware/authMiddleware')

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9)
    cb(null, unique + path.extname(file.originalname))
  }
})

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = ['.pdf', '.pptx']
    const ext = path.extname(file.originalname).toLowerCase()
    if (allowed.includes(ext)) cb(null, true)
    else cb(new Error('Only PDF and PPTX allowed'))
  }
})

router.post('/upload', protect, upload.single('file'), uploadDocument)
router.get('/my', protect, getMyDocuments)
router.get('/all', protect, adminOnly, getAllDocuments)
router.delete('/:id', protect, deleteDocument)
router.put('/:id/flashcards', protect, saveFlashcards)
router.put('/:id/quizzes', protect, saveQuizzes)

module.exports = router