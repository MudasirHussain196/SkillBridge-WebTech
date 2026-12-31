
const db = require('../config/db')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const registerUser = async (req, res) => {
    try {
        const {
            full_name,
            email,
            password,
            education_level,
            career_interest
        } = req.body

        if (!full_name || !email || !password) {
            return res.status(400).json({
                message: 'Name, email and password are required.'
            })
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: 'Password must be at least 8 characters.'
            })
        }

        const [existingUsers] = await db.execute(
            'SELECT user_id FROM users WHERE email = ?',
            [email]
        )

        if (existingUsers.length > 0) {
            return res.status(409).json({
                message: 'Email is already registered.'
            })
        }

        const password_hash = await bcrypt.hash(password, 12)

        await db.execute(
            `INSERT INTO users
            (full_name, email, password_hash, education_level, career_interest)
            VALUES (?, ?, ?, ?, ?)`,
            [
                full_name,
                email,
                password_hash,
                education_level || null,
                career_interest || null
            ]
        )

        return res.status(201).json({
            message: 'Registration successful!'
        })

    } catch (error) {
        console.error('Registration error:', error.message)

        return res.status(500).json({
            message: 'Registration failed. Please try again.'
        })
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required.'
            })
        }

        const [users] = await db.execute(
            'SELECT user_id, full_name, email, password_hash, role FROM users WHERE email = ?',
            [email]
        )

        if (users.length === 0) {
            return res.status(401).json({
                message: 'Invalid email or password.'
            })
        }

        const user = users[0]

        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
        )

        if (!passwordMatch) {
            return res.status(401).json({
                message: 'Invalid email or password.'
            })
        }

        if (!process.env.JWT_SECRET) {
            throw new Error('JWT_SECRET is not configured.')
        }

        const token = jwt.sign(
            {
                user_id: user.user_id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        )

        return res.json({
            message: 'Login successful!',
            token,
            user: {
                user_id: user.user_id,
                full_name: user.full_name,
                email: user.email,
                role: user.role
            }
        })

    } catch (error) {
        console.error('Login error:', error.message)

        return res.status(500).json({
            message: 'Login failed. Please try again.'
        })
    }
}

module.exports = { registerUser, loginUser }
module.exports = { registerUser, loginUser }