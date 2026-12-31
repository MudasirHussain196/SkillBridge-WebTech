
import { Link } from 'react-router-dom'
import '../App.css'

function Home() {
  const features = [
    {
      number: '01',
      icon: '◎',
      title: 'Skill Assessment',
      description:
        'Evaluate your current abilities and discover your strengths and weaknesses.',
    },
    {
      number: '02',
      icon: '⌖',
      title: 'Career Matching',
      description:
        'Explore career opportunities that match your skills and interests.',
    },
    {
      number: '03',
      icon: '↗',
      title: 'Skill Gap Analysis',
      description:
        'Understand which skills you need to develop for your target career.',
    },
    {
      number: '04',
      icon: '▤',
      title: 'Learning Roadmap',
      description:
        'Follow a structured learning plan to reach your career goals.',
    },
  ]

  return (
    <div className="app">
      <header className="navbar">
        <Link to="/" className="brand">
          <span className="brand-icon">S</span>
          SkillBridge<span className="brand-dot">.</span>
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="login-btn">Log in</Link>
          <Link to="/register" className="signup-btn">Get Started</Link>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot"></span>
              YOUR FUTURE STARTS WITH THE RIGHT SKILLS
            </div>

            <h1>
              Discover Your Skills.
              <br />
              Build Your <span>Future.</span>
            </h1>

            <p className="hero-description">
              Find the right career path, identify your skill gaps,
              and build a personalized learning roadmap with
              intelligent career guidance.
            </p>

            <div className="hero-actions">
              <Link to="/register" className="primary-btn">
                Explore Your Career <span>→</span>
              </Link>
              <a href="#features" className="secondary-btn">
                Discover How It Works
              </a>
            </div>

            <div className="hero-note">
              <span>✓</span> Career guidance powered by skill intelligence
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card main-card">
              <div className="visual-top">
                <div>
                  <span className="small-label">YOUR CAREER JOURNEY</span>
                  <h3>Build your potential</h3>
                </div>
                <span className="visual-symbol">✦</span>
              </div>

              <div className="visual-circle">
                <div className="circle-inner">
                  <span>SKILL</span>
                  <strong>+</strong>
                  <span>FUTURE</span>
                </div>
              </div>

              <div className="visual-bottom">
                <span>Discover</span>
                <span>Develop</span>
                <span>Achieve</span>
              </div>
            </div>

            <div className="floating-card floating-top">
              <span className="floating-icon">✦</span>
              <div>
                <strong>AI Career Guide</strong>
                <small>Your next step starts here</small>
              </div>
            </div>

            <div className="floating-card floating-bottom">
              <span className="check-icon">✓</span>
              <div>
                <strong>Growth begins here</strong>
                <small>One skill at a time</small>
              </div>
            </div>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="section-label">WHAT SKILLBRIDGE OFFERS</span>
            <h2>Everything you need to move forward</h2>
            <p>
              From understanding your abilities to planning your
              professional future.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <div className="feature-top">
                  <span className="feature-icon">{feature.icon}</span>
                  <span className="feature-number">{feature.number}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <a href="#about" className="feature-link">
                  Learn more <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <span className="section-label">ABOUT SKILLBRIDGE</span>
          <h2>Turn your potential into a clear career direction.</h2>
          <p>
            SkillBridge connects your existing skills with career
            requirements and helps you plan the next steps in your
            professional development.
          </p>
        </section>
      </main>

      <footer className="footer">
        <Link to="/" className="brand">
          <span className="brand-icon">S</span>
          SkillBridge<span className="brand-dot">.</span>
        </Link>
        <p>Building skills. Connecting futures.</p>
        <span>© 2026 SkillBridge</span>
      </footer>
    </div>
  )
}

export default Home
