
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const db = require('./config/db')

// Import routes
const authRoutes = require('./routes/authRoutes')
const assessmentRoutes = require('./routes/assessmentRoutes')
const careerRoutes = require('./routes/careerRoutes')
const assistantRoutes = require('./routes/assistantRoutes')
const roadmapRoutes = require('./routes/roadmapRoutes')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// API routes
app.use('/api/auth', authRoutes)
app.use('/api/assessment', assessmentRoutes)
app.use('/api/careers', careerRoutes)
app.use('/api/assistant', assistantRoutes)
app.use('/api/roadmap', roadmapRoutes)

// Assessment test
app.get('/api/assessment/test', (req, res) => {
    res.json({
        status: 'success',
        message: 'Assessment route is working!'
    })
})

// Home route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to SkillBridge API',
        status: 'Server is running successfully'
    })
})

// Database health check
app.get('/api/health/db', async (req, res) => {
    try {
        const [result] = await db.query(
            'SELECT DATABASE() AS database_name'
        )

        res.json({
            status: 'success',
            message: 'MySQL connected successfully!',
            database: result[0].database_name
        })
    } catch (error) {
        console.error('Database connection error:', error.message)

        res.status(500).json({
            status: 'error',
            message: 'Database connection failed'
        })
    }
})

// Handle unknown API routes
app.use((req, res) => {
    res.status(404).json({
        status: 'error',
        message: `Route not found: ${req.method} ${req.originalUrl}`
    })
})

// Global error handler
app.use((error, req, res, next) => {
    console.error('Server error:', error)

    res.status(500).json({
        status: 'error',
        message: 'Internal server error.'
    })
})

// Start server
const PORT = process.env.PORT || 5000

const server = app.listen(PORT, '0.0.0.0', () => {
    console.log('================================')
    console.log('SkillBridge Backend Started')
    console.log(`Server: http://localhost:${PORT}`)
    console.log('Status: Running')
    console.log('Roadmap API: Enabled')
    console.log('================================')
})

// Handle startup errors
server.on('error', (error) => {
    console.error('Server startup error:', error.message)

    if (error.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use.`)
    }

    process.exit(1)
})

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\nShutting down SkillBridge server...')

    server.close(() => {
        console.log('SkillBridge server stopped.')
        process.exit(0)
    })
})
