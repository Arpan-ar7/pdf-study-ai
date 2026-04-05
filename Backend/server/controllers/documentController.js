const Document = require('../models/Document')
const fs = require('fs')
const path = require('path')

const uploadDocument = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' })

    const doc = await Document.create({
      user: req.user._id,
      originalName: req.file.originalname,
      filename: req.file.filename,
      size: (req.file.size / (1024 * 1024)).toFixed(2) + ' MB'
    })

    res.status(201).json(doc)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

const getMyDocuments = async (req, res) => {
  try {
    const docs = await Document.find({ user: req.user._id }).sort({ createdAt: -1 })
    res.json(docs)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

const getAllDocuments = async (req, res) => {
  try {
    const docs = await Document.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
    res.json(docs)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

const deleteDocument = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id)
    if (!doc) return res.status(404).json({ message: 'Document not found' })

    const filePath = path.join(__dirname, '..', 'uploads', doc.filename)
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath)

    await doc.deleteOne()
    res.json({ message: 'Document deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

const saveFlashcards = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id)
    if (!doc) return res.status(404).json({ message: 'Document not found' })
    doc.flashcards = req.body.flashcards
    await doc.save()
    res.json({ flashcards: doc.flashcards })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

const saveQuizzes = async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id)
    if (!doc) return res.status(404).json({ message: 'Document not found' })
    doc.quizzes = req.body.quizzes
    await doc.save()
    res.json({ quizzes: doc.quizzes })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

module.exports = {
  uploadDocument,
  getMyDocuments,
  getAllDocuments,
  deleteDocument,
  saveFlashcards,
  saveQuizzes
}