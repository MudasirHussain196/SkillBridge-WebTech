
const express = require('express')
const router = express.Router()

const authMiddleware = require('../middleware/authMiddleware')
const { getCareerMatches } = require('../controllers/careerController')

router.get('/', authMiddleware, getCareerMatches)

module.exports = router
