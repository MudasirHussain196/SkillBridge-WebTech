
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../../Assessment.css'

function Assessment() {
  const questions = [
    {
      question: 'How comfortable are you with programming?',
      options: ['Beginner', 'Intermediate', 'Advanced'],
    },
    {
      question: 'How well do you understand databases and SQL?',
      options: ['Beginner', 'Intermediate', 'Advanced'],
    },
    {
      question: 'How would you rate your networking knowledge?',
      options: ['Beginner', 'Intermediate', 'Advanced'],
    },
    {
      question: 'How comfortable are you with web development?',
      options: ['Beginner', 'Intermediate', 'Advanced'],
    },
    {
      question: 'How well do you understand operating systems?',
      options: ['Beginner', 'Intermediate', 'Advanced'],
    },
  ]

  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const [latestAssessment, setLatestAssessment] = useState(null)
  const [loading, setLoading] = useState(false)
  const [checking, setChecking] = useState(true)
  const [message, setMessage] = useState('')

  const token = localStorage.getItem('skillbridge_token')

  useEffect(() => {
    const fetchLatestAssessment = async () => {
      if (!token) {
        setMessage('Please log in before taking the assessment.')
        setChecking(false)
        return
      }

      try {
        const response = await fetch(
          'http://localhost:5000/api/assessment/latest',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load results.')
        }

        setLatestAssessment(data.assessment)
      } catch (error) {
        setMessage(error.message)
      } finally {
        setChecking(false)
      }
    }

    fetchLatestAssessment()
  }, [token])

  const handleChange = (index, value) => {
    setAnswers((previous) => ({
      ...previous,
      [index]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')

    if (Object.keys(answers).length !== questions.length) {
      setMessage('Please answer all five questions.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(
        'http://localhost:5000/api/assessment',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ answers }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Assessment submission failed.')
      }

      setResult(data.result)
      setLatestAssessment({
        ...data.result,
        attempt_id: data.attempt_id,
        answers,
        created_at: new Date().toISOString(),
      })
      setAnswers({})
      setMessage(data.message)
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleRetake = () => {
    setAnswers({})
    setResult(null)
    setMessage('')
    window.scrollTo(0, 0)
  }

  if (checking) {
    return <div className="assessment-page">Loading assessment...</div>
  }

  if (!token) {
    return (
      <div className="assessment-page">
        <div className="assessment-container">
          <h1>Login Required</h1>
          <p>Please log in to take your skill assessment.</p>
          <Link to="/login">Go to Login</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="assessment-page">
      <div className="assessment-container">

        <Link to="/dashboard">← Back to Dashboard</Link>

        <h1>Skill Assessment</h1>
        <p>
          Evaluate your technical skills and discover your strengths.
        </p>

        {latestAssessment && !result && (
          <div className="assessment-result">
            <h2>Your Latest Assessment</h2>
            <p>
              Overall Level: <strong>{latestAssessment.overall_level}</strong>
            </p>
            <p>Beginner: {latestAssessment.beginner_count}</p>
            <p>Intermediate: {latestAssessment.intermediate_count}</p>
            <p>Advanced: {latestAssessment.advanced_count}</p>
            <p>Attempt ID: {latestAssessment.attempt_id}</p>
          </div>
        )}

        {result ? (
          <div className="assessment-result">
            <h2>Assessment Completed!</h2>

            <p>
              Your overall skill level:
              <strong> {result.overall_level}</strong>
            </p>

            <p>Beginner: {result.beginner_count}</p>
            <p>Intermediate: {result.intermediate_count}</p>
            <p>Advanced: {result.advanced_count}</p>

            <button onClick={handleRetake}>
              Retake Assessment
            </button>

            <Link to="/dashboard"> Return to Dashboard</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>

            {questions.map((item, index) => (
              <div className="assessment-question" key={index}>
                <h3>
                  {index + 1}. {item.question}
                </h3>

                {item.options.map((option) => (
                  <label key={option}>
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={option}
                      checked={answers[index] === option}
                      onChange={() => handleChange(index, option)}
                      required
                    />
                    {option}
                  </label>
                ))}
              </div>
            ))}

            {message && (
              <p role="alert">{message}</p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? 'Saving Assessment...' : 'Submit Assessment'}
            </button>

          </form>
        )}

        {result && message && <p role="status">{message}</p>}

      </div>
    </div>
  )
}

export default Assessment
