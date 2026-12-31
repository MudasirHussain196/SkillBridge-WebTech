
import { useEffect, useState } from 'react'
import './RoadmapProgress.css'

const roadmap = [
    {
        week: 1,
        title: 'SQL Fundamentals',
        tasks: [
            'Learn SELECT, INSERT, UPDATE and DELETE.',
            'Practise WHERE, ORDER BY and GROUP BY.',
            'Learn INNER JOIN and LEFT JOIN.',
            'Complete 20 SQL practice queries.'
        ]
    },
    {
        week: 2,
        title: 'Database Design',
        tasks: [
            'Learn tables, rows and columns.',
            'Understand primary and foreign keys.',
            'Study normalization (1NF, 2NF and 3NF).',
            'Design a Student Management Database.'
        ]
    },
    {
        week: 3,
        title: 'Database Administration',
        tasks: [
            'Practise MySQL and SQL Server.',
            'Create databases and user accounts.',
            'Learn database permissions.',
            'Practise backup and recovery.'
        ]
    },
    {
        week: 4,
        title: 'Advanced SQL',
        tasks: [
            'Learn indexes and views.',
            'Understand stored procedures.',
            'Practise transactions.',
            'Learn query optimization.'
        ]
    },
    {
        week: 5,
        title: 'Database Security',
        tasks: [
            'Learn authentication and authorization.',
            'Understand SQL injection prevention.',
            'Study database auditing.',
            'Practise access control.'
        ]
    },
    {
        week: 6,
        title: 'Final Practical Project',
        tasks: [
            'Create related database tables.',
            'Add sample records.',
            'Write complex SQL queries.',
            'Create reports.',
            'Implement backup and permissions.'
        ]
    }
]

function RoadmapProgress() {
    const [completed, setCompleted] = useState({})
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [saveMessage, setSaveMessage] = useState('')

    const token = localStorage.getItem('skillbridge_token')
    const career = 'Database Administrator'

    useEffect(() => {
        const loadProgress = async () => {
            if (!token) {
                setError('Please log in again to access your roadmap.')
                setLoading(false)
                return
            }

            try {
                const response = await fetch(
                    'http://localhost:5000/api/roadmap',
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                )

                const data = await response.json()

                if (!response.ok) {
                    throw new Error(
                        data.message || 'Unable to load progress.'
                    )
                }

                const savedProgress = {}

                data.progress.forEach(item => {
                    if (item.career_title === career) {
                        savedProgress[
                            `${item.week_number}-${item.task_number}`
                        ] = Boolean(item.is_completed)
                    }
                })

                setCompleted(savedProgress)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        loadProgress()
    }, [token])

    const handleTaskChange = async (
        week,
        weekTitle,
        taskNumber,
        taskTitle,
        checked
    ) => {
        const key = `${week}-${taskNumber}`
        const previous = completed[key] || false

        setCompleted(current => ({
            ...current,
            [key]: checked
        }))

        setSaving(true)
        setError('')
        setSaveMessage('')

        try {
            const response = await fetch(
                'http://localhost:5000/api/roadmap',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        career_title: career,
                        week_number: week,
                        week_title: weekTitle,
                        task_number: taskNumber,
                        task_title: taskTitle,
                        is_completed: checked
                    })
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(
                    data.message || 'Unable to save progress.'
                )
            }

            setSaveMessage('Progress saved successfully.')
        } catch (err) {
            setCompleted(current => ({
                ...current,
                [key]: previous
            }))

            setError(err.message)
        } finally {
            setSaving(false)
        }
    }

    const totalTasks = roadmap.reduce(
        (total, week) => total + week.tasks.length,
        0
    )

    const completedTasks = roadmap.reduce(
        (total, week) =>
            total +
            week.tasks.filter((_, index) =>
                completed[`${week.week}-${index + 1}`]
            ).length,
        0
    )

    const percentage = Math.round(
        (completedTasks / totalTasks) * 100
    )

    if (loading) {
        return (
            <div className="roadmap-progress">
                <p>Loading your learning progress...</p>
            </div>
        )
    }

    return (
        <section className="roadmap-progress">

            <div className="roadmap-heading">
                <div>
                    <h2>My Learning Roadmap</h2>
                    <p>Career: {career}</p>
                    <p>Recommended duration: 6 weeks</p>
                </div>

                <div className="roadmap-percentage">
                    {percentage}%
                </div>
            </div>

            <div className="roadmap-progress-track">
                <div
                    className="roadmap-progress-fill"
                    style={{ width: `${percentage}%` }}
                />
            </div>

            <p className="roadmap-summary">
                {completedTasks} of {totalTasks} tasks completed
            </p>

            {error && (
                <p className="roadmap-error">
                    {error}
                </p>
            )}

            {saveMessage && (
                <p className="roadmap-saving">
                    {saveMessage}
                </p>
            )}

            {roadmap.map(week => {
                const weekCompleted = week.tasks.filter(
                    (_, index) =>
                        completed[`${week.week}-${index + 1}`]
                ).length

                const weekPercentage = Math.round(
                    (weekCompleted / week.tasks.length) * 100
                )

                return (
                    <div className="roadmap-week" key={week.week}>

                        <div className="roadmap-week-heading">
                            <div>
                                <h3>
                                    Week {week.week}: {week.title}
                                </h3>

                                <p>
                                    {weekCompleted} of {week.tasks.length} completed
                                </p>
                            </div>

                            <strong>{weekPercentage}%</strong>
                        </div>

                        <div className="roadmap-tasks">
                            {week.tasks.map((task, index) => (
                                <label
                                    className="roadmap-task"
                                    key={index}
                                >
                                    <input
                                        type="checkbox"
                                        checked={
                                            !!completed[
                                                `${week.week}-${index + 1}`
                                            ]
                                        }
                                        disabled={saving}
                                        onChange={event =>
                                            handleTaskChange(
                                                week.week,
                                                week.title,
                                                index + 1,
                                                task,
                                                event.target.checked
                                            )
                                        }
                                    />

                                    <span>{task}</span>
                                </label>
                            ))}
                        </div>

                    </div>
                )
            })}

            {saving && (
                <p className="roadmap-saving">
                    Saving your progress...
                </p>
            )}

            <p className="roadmap-summary">
                Your progress is saved to your SkillBridge account.
            </p>

        </section>
    )
}

export default RoadmapProgress
