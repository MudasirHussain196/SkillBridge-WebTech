
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Login.css'

function Login() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData(previousData => ({
      ...previousData,
      [name]: value
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.message || 'Invalid email or password.')
        return
      }

      if (!data.token || !data.user) {
        setMessage('Login response is incomplete. Please try again.')
        return
      }

      localStorage.setItem('skillbridge_token', data.token)
      localStorage.setItem(
        'skillbridge_user',
        JSON.stringify(data.user)
      )

      navigate('/dashboard', { replace: true })

    } catch (error) {
      console.error('Login error:', error)
      setMessage('Unable to connect to the server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-brand">
          <div className="login-logo">S</div>
          <h2>SkillBridge<span>.</span></h2>
        </div>

        <h1>Welcome Back</h1>

        <p className="login-subtitle">
          Sign in to continue your career journey.
        </p>

        <form className="login-form" onSubmit={handleSubmit}>

          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
          />

          {message && (
            <p role="alert" className="login-message">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>

        </form>

        <p className="register-text">
          Don't have an account?{' '}
          <Link to="/register">Create Account</Link>
        </p>

        <p className="login-footer">
          Building skills. Connecting futures.
        </p>

        <Link to="/" className="login-home-link">
          Back to Home
        </Link>

      </div>
    </div>
  )
}

export default Login
