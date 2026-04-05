const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use('/uploads', express.static('uploads'))

// Routes
app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/documents', require('./routes/documentRoutes'))
app.use('/api/admin', require('./routes/adminRoutes'))

// Test route
app.get('/', (req, res) => {
  res.json({ message: '🚀 PDF Study AI Backend Running!' })
})

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Connected')
    app.listen(process.env.PORT, () => {
      console.log(`🚀 Server running on port ${process.env.PORT}`)
    })
  })
  .catch(err => console.log('❌ Error:', err))