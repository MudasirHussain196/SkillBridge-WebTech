
const db = require('../config/db')

const submitAssessment = async (req, res) => {
    try {
        const { answers } = req.body
        const user_id = req.user.user_id

        if (!answers || typeof answers !== 'object' || Array.isArray(answers)) {
            return res.status(400).json({
                message: 'Assessment answers are required.'
            })
        }

        const questions = [
            'programming',
            'databases',
            'networking',
            'web_development',
            'operating_systems'
        ]

        const validLevels = ['Beginner', 'Intermediate', 'Advanced']

        if (!questions.every((question, index) =>
            validLevels.includes(answers[index])
        )) {
            return res.status(400).json({
                message: 'Please answer all five questions correctly.'
            })
        }

        const values = Object.values(answers)

        const beginner_count = values.filter(
            level => level === 'Beginner'
        ).length

        const intermediate_count = values.filter(
            level => level === 'Intermediate'
        ).length

        const advanced_count = values.filter(
            level => level === 'Advanced'
        ).length

        const average = (
            beginner_count +
            intermediate_count * 2 +
            advanced_count * 3
        ) / 5

        let overall_level = 'Beginner'

        if (average >= 2.5) {
            overall_level = 'Advanced'
        } else if (average >= 1.5) {
            overall_level = 'Intermediate'
        }

        const [result] = await db.execute(
            `INSERT INTO assessment_attempts
            (user_id, answers, total_questions, beginner_count,
             intermediate_count, advanced_count, overall_level)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                user_id,
                JSON.stringify(answers),
                5,
                beginner_count,
                intermediate_count,
                advanced_count,
                overall_level
            ]
        )

        return res.status(201).json({
            message: 'Assessment saved successfully!',
            attempt_id: result.insertId,
            result: {
                total_questions: 5,
                beginner_count,
                intermediate_count,
                advanced_count,
                overall_level
            }
        })

    } catch (error) {
        console.error('Assessment submission error:', error.message)

        return res.status(500).json({
            message: 'Unable to save assessment.'
        })
    }
}

const getLatestAssessment = async (req, res) => {
    try {
        const user_id = req.user.user_id

        const [results] = await db.execute(
            `SELECT attempt_id, answers, total_questions,
                    beginner_count, intermediate_count,
                    advanced_count, overall_level, created_at
             FROM assessment_attempts
             WHERE user_id = ?
             ORDER BY created_at DESC, attempt_id DESC
             LIMIT 1`,
            [user_id]
        )

        if (results.length === 0) {
            return res.json({
                message: 'No assessment completed yet.',
                assessment: null
            })
        }

        const assessment = results[0]

        if (typeof assessment.answers === 'string') {
            assessment.answers = JSON.parse(assessment.answers)
        }

        return res.json({
            message: 'Latest assessment retrieved successfully.',
            assessment
        })

    } catch (error) {
        console.error('Assessment retrieval error:', error.message)

        return res.status(500).json({
            message: 'Unable to retrieve assessment.'
        })
    }
}

module.exports = {
    submitAssessment,
    getLatestAssessment
}
