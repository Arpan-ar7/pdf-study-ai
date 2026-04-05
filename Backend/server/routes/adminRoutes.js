const express = require('express')
const router = express.Router()
const User = require('../models/User')
const Document = require('../models/Document')
const { protect, adminOnly } = require('../middleware/authMiddleware')

// Get all users
router.get('/users', protect, adminOnly, async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 })
    res.json(users)
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Delete user
router.delete('/users/:id', protect, adminOnly, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id)
    res.json({ message: 'User deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

// Get stats
router.get('/stats', protect, adminOnly, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments()
    const totalDocs = await Document.countDocuments()
    const activeUsers = await User.countDocuments({ role: 'student' })
    res.json({ totalUsers, totalDocs, activeUsers })
  } catch (err) {
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router