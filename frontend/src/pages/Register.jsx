
import { useState } from 'react'
import './Register.css'

function Register() {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    confirmPassword: '',
    education_level: '',
    career_interest: ''
  })

  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')

    if (formData.password !== formData.confirmPassword) {
      setMessage('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            full_name: formData.full_name,
            email: formData.email,
            password: formData.password,
            education_level: formData.education_level,
            career_interest: formData.career_interest
          })
        }
      )

      const data = await response.json()
      setMessage(data.message)

      if (response.ok) {
        setFormData({
          full_name: '',
          email: '',
          password: '',
          confirmPassword: '',
          education_level: '',
          career_interest: ''
        })
      }
    } catch (error) {
      setMessage('Unable to connect to the server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="register-page">
      <div className="register-card">

        <div className="register-brand">
          <div className="register-logo">S</div>
          <h2>SkillBridge<span>.</span></h2>
        </div>

        <h1>Create Your Account</h1>

        <p className="register-subtitle">
          Start building your professional future with SkillBridge.
        </p>

        <form className="register-form" onSubmit={handleSubmit}>

          <label htmlFor="fullName">Full Name</label>
          <input
            type="text"
            id="fullName"
            name="full_name"
            placeholder="Enter your full name"
            value={formData.full_name}
            onChange={handleChange}
            required
          />

          <label htmlFor="registerEmail">Email Address</label>
          <input
            type="email"
            id="registerEmail"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="registerPassword">Password</label>
          <input
            type="password"
            id="registerPassword"
            name="password"
            placeholder="Create a password"
            minLength="8"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Confirm your password"
            minLength="8"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <label htmlFor="education">Education Level</label>
          <select
            id="education"
            name="education_level"
            value={formData.education_level}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Select your education</option>
            <option value="matric">Matriculation</option>
            <option value="intermediate">Intermediate</option>
            <option value="bachelors">Bachelor's Degree</option>
            <option value="masters">Master's Degree</option>
            <option value="other">Other</option>
          </select>

          <label htmlFor="careerInterest">Career Interest</label>
          <select
            id="careerInterest"
            name="career_interest"
            value={formData.career_interest}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Select your career interest</option>
            <option value="web-development">Web Development</option>
            <option value="software-engineering">Software Engineering</option>
            <option value="data-science">Data Science</option>
            <option value="cybersecurity">Cybersecurity</option>
            <option value="cloud-computing">Cloud Computing</option>
            <option value="ai">Artificial Intelligence</option>
            <option value="other">Other</option>
          </select>

          {message && (
            <p role="alert" className="register-message">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="register-button"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

        </form>

        <p className="register-login">
          Already have an account?
          <a href="/login"> Sign In</a>
        </p>

        <p className="register-footer">
          Building skills. Connecting futures.
        </p>

      </div>
    </div>
  )
}

export default Register
