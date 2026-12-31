
const db = require('../config/db')

const getRoadmapProgress = async (req, res) => {
    try {
        const userId = req.user.user_id

        const [progress] = await db.query(
            `SELECT *
             FROM roadmap_progress
             WHERE user_id = ?
             ORDER BY week_number, task_number`,
            [userId]
        )

        res.json({
            status: 'success',
            progress
        })
    } catch (error) {
        console.error('Get roadmap progress error:', error.message)

        res.status(500).json({
            status: 'error',
            message: 'Unable to retrieve roadmap progress.'
        })
    }
}

const updateRoadmapProgress = async (req, res) => {
    try {
        const userId = req.user.user_id

        const {
            career_title,
            week_number,
            week_title,
            task_number,
            task_title,
            is_completed
        } = req.body

        if (
            !career_title ||
            !week_number ||
            !week_title ||
            !task_number ||
            !task_title ||
            typeof is_completed !== 'boolean'
        ) {
            return res.status(400).json({
                status: 'error',
                message: 'All roadmap task fields are required.'
            })
        }

        await db.query(
            `INSERT INTO roadmap_progress
            (
                user_id,
                career_title,
                week_number,
                week_title,
                task_number,
                task_title,
                is_completed,
                completed_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
                is_completed = VALUES(is_completed),
                completed_at = VALUES(completed_at)`,
            [
                userId,
                career_title,
                week_number,
                week_title,
                task_number,
                task_title,
                is_completed,
                is_completed ? new Date() : null
            ]
        )

        res.json({
            status: 'success',
            message: 'Roadmap progress saved successfully.'
        })
    } catch (error) {
        console.error('Update roadmap progress error:', error.message)

        res.status(500).json({
            status: 'error',
            message: 'Unable to save roadmap progress.'
        })
    }
}

module.exports = {
    getRoadmapProgress,
    updateRoadmapProgress
}
