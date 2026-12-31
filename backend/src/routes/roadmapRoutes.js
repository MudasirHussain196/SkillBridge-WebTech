
const express = require('express')
const router = express.Router()

const authMiddleware = require('../middleware/authMiddleware')

const {
    getRoadmapProgress,
    updateRoadmapProgress
} = require('../controllers/roadmapController')

// Retrieve saved progress
router.get('/', authMiddleware, getRoadmapProgress)

// Save or update progress
router.post('/', authMiddleware, updateRoadmapProgress)

module.exports = router
