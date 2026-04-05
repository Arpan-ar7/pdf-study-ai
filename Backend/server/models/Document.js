const mongoose = require('mongoose')

const documentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  originalName: { type: String, required: true },
  filename: { type: String, required: true },
  size: { type: String },
  flashcards: [{ question: String, answer: String }],
  quizzes: [{ question: String, options: [String], answer: String }]
}, { timestamps: true })

module.exports = mongoose.model('Document', documentSchema)