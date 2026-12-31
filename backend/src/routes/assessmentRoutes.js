
const express = require('express')
const router = express.Router()

const authMiddleware = require('../middleware/authMiddleware')

const {
    submitAssessment,
    getLatestAssessment
} = require('../controllers/assessmentController')

router.post('/', authMiddleware, submitAssessment)

router.get('/latest', authMiddleware, getLatestAssessment)

module.exports = router
