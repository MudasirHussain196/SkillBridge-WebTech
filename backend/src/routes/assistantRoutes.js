const express = require('express')
const router = express.Router()

const authMiddleware = require('../middleware/authMiddleware')
const { chatWithAssistant } = require('../controllers/assistantController')

router.post('/', authMiddleware, chatWithAssistant)

module.exports = router
