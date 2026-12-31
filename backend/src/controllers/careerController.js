
const db = require('../config/db')

const getCareerMatches = async (req, res) => {
    try {
        const userId = req.user.user_id

        const [assessments] = await db.execute(
            `SELECT answers, overall_level
             FROM assessment_attempts
             WHERE user_id = ?
             ORDER BY created_at DESC, attempt_id DESC
             LIMIT 1`,
            [userId]
        )

        if (assessments.length === 0) {
            return res.status(400).json({
                message: 'Please complete your skill assessment first.'
            })
        }

        const answers = typeof assessments[0].answers === 'string'
            ? JSON.parse(assessments[0].answers)
            : assessments[0].answers

        const [careers] = await db.execute('SELECT * FROM careers')

        const matches = careers.map(career => {
            const name = Object.values(career).join(' ').toLowerCase()
            let score = 0

            if (name.includes('software') || name.includes('developer')) {
                if (answers[0] !== 'Beginner') score += 2
                if (answers[3] !== 'Beginner') score += 2
            }

            if (name.includes('database') || name.includes('data')) {
                if (answers[1] !== 'Beginner') score += 3
            }

            if (name.includes('network') || name.includes('security')) {
                if (answers[2] !== 'Beginner') score += 3
            }

            if (name.includes('system') || name.includes('administrator')) {
                if (answers[4] !== 'Beginner') score += 3
            }

            return { ...career, match_score: score }
        })

        matches.sort((a, b) => b.match_score - a.match_score)

        return res.json({
            message: 'Career matches generated successfully.',
            overall_level: assessments[0].overall_level,
            matches
        })

    } catch (error) {
        console.error('Career matching error:', error.message)
        return res.status(500).json({
            message: 'Unable to generate career matches.'
        })
    }
}

module.exports = { getCareerMatches }
