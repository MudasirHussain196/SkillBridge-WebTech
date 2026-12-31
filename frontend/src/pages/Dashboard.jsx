
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import RoadmapProgress from '../components/RoadmapProgress'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('skillbridge_user') || '{}')
  const token = localStorage.getItem('skillbridge_token')

  const [assessment, setAssessment] = useState(null)
  const [careerMatches, setCareerMatches] = useState([])
  const [loading, setLoading] = useState(true)
  const [careerLoading, setCareerLoading] = useState(false)
  const [careerError, setCareerError] = useState('')
  const [showCareers, setShowCareers] = useState(false)

  const [showAssistant, setShowAssistant] = useState(false)
  const [message, setMessage] = useState('')
  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'assistant',
      text: 'Hello! I am your SkillBridge Career Assistant. Ask me about career choices, programming, databases, networking, cybersecurity, or learning roadmaps.'
    }
  ])
  const [chatLoading, setChatLoading] = useState(false)

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!token) {
        setLoading(false)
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

        if (response.ok) {
          setAssessment(data.assessment)
        }
      } catch (error) {
        console.error('Assessment error:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [token])

  const exploreCareers = async () => {
    if (showCareers) {
      setShowCareers(false)
      return
    }

    setShowCareers(true)

    if (careerMatches.length > 0) return

    setCareerLoading(true)
    setCareerError('')

    try {
      const response = await fetch(
        'http://localhost:5000/api/careers',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load career recommendations.')
      }

      setCareerMatches(data.matches || [])
    } catch (error) {
      console.error('Career matching error:', error)
      setCareerError(error.message)
    } finally {
      setCareerLoading(false)
    }
  }

  const sendMessage = async (event) => {
    event.preventDefault()

    const userMessage = message.trim()

    if (!userMessage || chatLoading) return

    setChatMessages(previous => [
      ...previous,
      { sender: 'user', text: userMessage }
    ])

    setMessage('')
    setChatLoading(true)

    try {
      const response = await fetch(
        'http://localhost:5000/api/assistant',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ message: userMessage }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to get a response.')
      }

      setChatMessages(previous => [
        ...previous,
        { sender: 'assistant', text: data.reply }
      ])
    } catch (error) {
      setChatMessages(previous => [
        ...previous,
        {
          sender: 'assistant',
          text: `Sorry, I could not process your question: ${error.message}`
        }
      ])
    } finally {
      setChatLoading(false)
    }
  }

  return (
    <div className="dashboard">
      <aside className="dashboard-sidebar">
        <h2>SkillBridge</h2>

        <nav>
          <a href="#overview" className="active">Overview</a>
          <a href="#assessment">Skill Assessment</a>
          <a href="#careers">Career Matches</a>
          <a href="#roadmap">Learning Roadmap</a>
          <a href="#assistant">AI Assistant</a>
        </nav>

        <Link to="/" className="dashboard-logout">Home</Link>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <p>STUDENT DASHBOARD</p>
            <h1>Welcome, {user.full_name || 'Student'}!</h1>
            <span>Your journey towards a successful career starts here.</span>
          </div>

          <div className="dashboard-avatar">
            {(user.full_name || 'S').charAt(0).toUpperCase()}
          </div>
        </header>

        <section className="dashboard-cards" id="overview">
          <article className="dashboard-card">
            <span>My Skills</span>
            <h2>{assessment ? assessment.total_questions : 0}</h2>
            <p>Skills assessed</p>
          </article>

          <article className="dashboard-card">
            <span>Career Matches</span>
            <h2>{careerMatches.length}</h2>
            <p>Recommended careers</p>
          </article>

          <article className="dashboard-card">
            <span>Learning Progress</span>
            <h2>Track Below</h2>
            <p>Complete roadmap tasks</p>
          </article>
        </section>

        <section className="dashboard-section" id="assessment">
          <h2>Skill Assessment</h2>
          <p>Identify your current skills and discover areas where you can improve.</p>

          <button onClick={() => navigate('/assessment')}>
            {assessment ? 'Retake Assessment' : 'Start Assessment'}
          </button>

          <div className="assessment-result">
            <h3>Latest Assessment Results</h3>

            {loading ? (
              <p>Loading your assessment...</p>
            ) : assessment ? (
              <>
                <p>
                  Overall Skill Level: <strong>{assessment.overall_level}</strong>
                </p>
                <p>Beginner: {assessment.beginner_count}</p>
                <p>Intermediate: {assessment.intermediate_count}</p>
                <p>Advanced: {assessment.advanced_count}</p>
              </>
            ) : (
              <p>You have not completed an assessment yet.</p>
            )}
          </div>
        </section>

        <section className="dashboard-section" id="careers">
          <h2>Career Recommendations</h2>
          <p>Discover career paths that match your interests, education, and skills.</p>

          <button onClick={exploreCareers}>
            {showCareers ? 'Hide Career Matches' : 'Explore Careers'}
          </button>

          {showCareers && (
            <div style={{ marginTop: '25px' }}>
              {careerLoading ? (
                <p>Finding your career matches...</p>
              ) : careerError ? (
                <p style={{ color: 'red' }}>{careerError}</p>
              ) : careerMatches.length > 0 ? (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                  gap: '18px'
                }}>
                  {careerMatches.map((career) => (
                    <article
                      key={career.career_id}
                      style={{
                        padding: '22px',
                        background: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '12px',
                        boxShadow: '0 3px 12px rgba(0,0,0,0.05)'
                      }}
                    >
                      <h3>{career.career_title}</h3>
                      <p>{career.career_category}</p>
                      <p>{career.description}</p>
                      <p><strong>Education:</strong> {career.required_education}</p>
                      <p><strong>Average Salary:</strong> {career.average_salary}</p>
                      <p><strong>Career Level:</strong> {career.career_level}</p>
                      <p><strong>Match Score:</strong> {career.match_score}</p>
                    </article>
                  ))}
                </div>
              ) : (
                <p>No career matches found. Please complete your assessment first.</p>
              )}
            </div>
          )}
        </section>

        <section className="dashboard-section" id="roadmap">
          <h2>Personalized Learning Roadmap</h2>
          <p>Track your learning activities and save your completed tasks.</p>

          <RoadmapProgress />
        </section>

        <section className="dashboard-section ai-section" id="assistant">
          <h2>AI Career Assistant</h2>
          <p>Get personalized guidance about career choices, technical skills, and learning paths.</p>

          <button onClick={() => setShowAssistant(!showAssistant)}>
            {showAssistant ? 'Close Assistant' : 'Open AI Assistant'}
          </button>

          {showAssistant && (
            <div style={{
              marginTop: '25px',
              background: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '14px',
              overflow: 'hidden',
              maxWidth: '750px'
            }}>
              <div style={{
                padding: '18px',
                background: '#172554',
                color: 'white'
              }}>
                <h3 style={{ margin: 0 }}>SkillBridge Career Assistant</h3>
                <p style={{ margin: '6px 0 0', fontSize: '13px' }}>
                  Your personal career guidance assistant
                </p>
              </div>

              <div style={{
                padding: '18px',
                height: '350px',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px'
              }}>
                {chatMessages.map((chat, index) => (
                  <div
                    key={index}
                    style={{
                      alignSelf: chat.sender === 'user' ? 'flex-end' : 'flex-start',
                      background: chat.sender === 'user' ? '#dbeafe' : '#f1f5f9',
                      padding: '12px 16px',
                      borderRadius: '12px',
                      maxWidth: '85%',
                      color: '#172554',
                      lineHeight: '1.6',
                      whiteSpace: 'pre-wrap'
                    }}
                  >
                    <strong>
                      {chat.sender === 'user' ? 'You' : 'Career Assistant'}
                    </strong>
                    <p style={{ margin: '5px 0 0' }}>{chat.text}</p>
                  </div>
                ))}

                {chatLoading && (
                  <p style={{ color: '#64748b' }}>
                    Career Assistant is typing...
                  </p>
                )}
              </div>

              <form
                onSubmit={sendMessage}
                style={{
                  display: 'flex',
                  gap: '10px',
                  padding: '15px',
                  borderTop: '1px solid #e2e8f0'
                }}
              >
                <input
                  type="text"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Ask about your career..."
                  disabled={chatLoading}
                  style={{
                    flex: 1,
                    minWidth: 0,
                    padding: '12px',
                    border: '1px solid #cbd5e1',
                    borderRadius: '8px'
                  }}
                />

                <button
                  type="submit"
                  disabled={chatLoading || !message.trim()}
                >
                  Send
                </button>
              </form>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default Dashboard
