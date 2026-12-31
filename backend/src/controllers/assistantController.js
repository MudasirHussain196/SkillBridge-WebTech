
const db = require('../config/db')

// Generate a career-specific learning roadmap
const getRoadmap = (career, level) => {
    const name = String(career || '').toLowerCase()

    if (name.includes('database')) {
        return `
DATABASE ADMINISTRATOR ROADMAP
Your Current Level: ${level}
Recommended Duration: 6 Weeks

WEEK 1: SQL FUNDAMENTALS
- Learn SELECT, INSERT, UPDATE and DELETE.
- Practise WHERE, ORDER BY and GROUP BY.
- Learn INNER JOIN and LEFT JOIN.
- Complete 20 SQL practice queries.

WEEK 2: DATABASE DESIGN
- Learn tables, rows and columns.
- Understand primary and foreign keys.
- Study normalization (1NF, 2NF and 3NF).
- Design a Student Management Database.

WEEK 3: DATABASE ADMINISTRATION
- Practise MySQL and SQL Server.
- Create databases and user accounts.
- Learn database permissions.
- Practise backup and recovery.

WEEK 4: ADVANCED SQL
- Learn indexes and views.
- Understand stored procedures.
- Practise transactions.
- Learn query optimization.

WEEK 5: DATABASE SECURITY
- Learn authentication and authorization.
- Understand SQL injection prevention.
- Study database auditing.
- Practise access control.

WEEK 6: FINAL PRACTICAL PROJECT
Build a complete Student Management Database.
- Create related database tables.
- Add sample records.
- Write complex SQL queries.
- Create reports.
- Implement backup and permissions.

FINAL DELIVERABLE:
A working database project with SQL scripts and documentation.
`
    }

    if (name.includes('network')) {
        return `
NETWORK ENGINEER ROADMAP
Your Current Level: ${level}
Recommended Duration: 6 Weeks

WEEK 1: NETWORKING FUNDAMENTALS
- OSI and TCP/IP models.
- Network devices and topologies.
- LAN, WAN and WLAN.

WEEK 2: IP ADDRESSING
- IPv4 addressing.
- Subnetting and CIDR.
- Public and private IP addresses.

WEEK 3: SWITCHING
- Ethernet and MAC addresses.
- Switch configuration.
- VLANs.

WEEK 4: ROUTING
- Static routing.
- RIP and OSPF fundamentals.
- Default gateways.

WEEK 5: NETWORK SERVICES
- DHCP and DNS.
- TCP and UDP.
- Network troubleshooting.

WEEK 6: PRACTICAL PROJECT
Build a multi-department network in Cisco Packet Tracer.
Configure routers, switches, IP addresses and connectivity.

FINAL DELIVERABLE:
A working network simulation with documentation.
`
    }

    if (name.includes('cybersecurity')) {
        return `
CYBERSECURITY ANALYST ROADMAP
Your Current Level: ${level}
Recommended Duration: 6 Weeks

WEEK 1: NETWORKING FUNDAMENTALS
- OSI and TCP/IP.
- IP addressing and ports.
- Basic network troubleshooting.

WEEK 2: LINUX FUNDAMENTALS
- Linux commands.
- Files and permissions.
- Users and processes.

WEEK 3: SECURITY FUNDAMENTALS
- CIA security principles.
- Authentication and authorization.
- Common vulnerabilities.

WEEK 4: SECURITY TOOLS
- Wireshark fundamentals.
- Network traffic analysis.
- Security monitoring.

WEEK 5: DEFENSIVE SECURITY
- Firewalls.
- Access control.
- Incident reporting.

WEEK 6: PRACTICAL PROJECT
Create an authorized virtual lab.
Analyse sample network traffic and document security risks.

FINAL DELIVERABLE:
A security analysis report and lab documentation.
`
    }

    if (name.includes('data analyst')) {
        return `
DATA ANALYST ROADMAP
Your Current Level: ${level}
Recommended Duration: 6 Weeks

WEEK 1: EXCEL
- Formulas and functions.
- Sorting and filtering.
- Charts and pivot tables.

WEEK 2: SQL
- SELECT and JOIN.
- GROUP BY.
- Aggregate functions.

WEEK 3: PYTHON
- Python fundamentals.
- Pandas.
- Data cleaning.

WEEK 4: DATA VISUALIZATION
- Power BI.
- Charts and dashboards.
- Report creation.

WEEK 5: DATA ANALYSIS
- Data exploration.
- Finding patterns.
- Interpreting results.

WEEK 6: PRACTICAL PROJECT
Analyse a real-world dataset and create a Power BI dashboard.

FINAL DELIVERABLE:
A data analysis project and portfolio.
`
    }

    return `
SOFTWARE DEVELOPER ROADMAP
Your Current Level: ${level}
Recommended Duration: 6 Weeks

WEEK 1: PROGRAMMING FUNDAMENTALS
- Variables and data types.
- Conditions and loops.
- Functions and problem-solving.

WEEK 2: WEB DEVELOPMENT
- HTML.
- CSS.
- JavaScript fundamentals.

WEEK 3: FRONTEND DEVELOPMENT
- React fundamentals.
- Components and state.
- API integration.

WEEK 4: BACKEND DEVELOPMENT
- Node.js.
- Express.
- REST APIs.

WEEK 5: DATABASE AND GIT
- SQL.
- Database integration.
- Git and GitHub.

WEEK 6: PRACTICAL PROJECT
Build a full-stack application with authentication and database connectivity.

FINAL DELIVERABLE:
A working application and project documentation.
`
}

// Main Career Assistant controller
const chatWithAssistant = async (req, res) => {
    try {
        const userId = req.user.user_id
        const message = String(req.body.message || '').trim().toLowerCase()

        console.log('NEW ASSISTANT CODE RECEIVED:', message)

        if (!message) {
            return res.status(400).json({
                message: 'Please enter a question.'
            })
        }

        // Get the latest assessment
        const [assessments] = await db.execute(
            `SELECT answers, overall_level
             FROM assessment_attempts
             WHERE user_id = ?
             ORDER BY created_at DESC, attempt_id DESC
             LIMIT 1`,
            [userId]
        )

        if (!assessments.length) {
            return res.json({
                status: 'success',
                reply: 'Please complete your Skill Assessment first.'
            })
        }

        const assessment = assessments[0]

        const answers = typeof assessment.answers === 'string'
            ? JSON.parse(assessment.answers)
            : assessment.answers

        // Get career records
        const [careers] = await db.execute(
            'SELECT * FROM careers'
        )

        if (!careers.length) {
            return res.status(404).json({
                message: 'No career records found.'
            })
        }

        // Calculate career matches
        const matches = careers.map(career => {
            const name = String(career.career_title || '').toLowerCase()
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

            return {
                ...career,
                match_score: score
            }
        })

        matches.sort((a, b) => b.match_score - a.match_score)

        const topCareer = matches[0]
        const careerName = topCareer.career_title

        let reply = ''

        // Roadmap requests must be checked before other keywords
        if (
            message.includes('roadmap') ||
            message.includes('learning plan') ||
            message.includes('learning path') ||
            message.includes('career plan') ||
            message.includes('how do i become') ||
            message.includes('how to become') ||
            message.includes('what should i learn')
        ) {
            reply = getRoadmap(
                careerName,
                assessment.overall_level
            )

        } else if (
            message.includes('best career') ||
            message.includes('recommend') ||
            message.includes('which career') ||
            message.includes('career for me')
        ) {
            reply = `Based on your assessment, your current overall skill level is ${assessment.overall_level}. Your highest-ranked career match is ${careerName}. ${topCareer.description} This is your current recommended career based on your assessment results.`

        } else if (
            message.includes('database') ||
            message.includes('sql') ||
            message.includes('dba')
        ) {
            reply = 'For Database Administration, learn SQL, database design, normalization, MySQL or SQL Server, backup and recovery, indexing, query optimization and database security. Build a Student Management Database as a practical project.'

        } else if (
            message.includes('network') ||
            message.includes('cyber') ||
            message.includes('security')
        ) {
            reply = 'Start with networking fundamentals, OSI and TCP/IP, IP addressing, subnetting, routing and switching. Then learn Linux, firewalls and defensive security. Practise using Cisco Packet Tracer and authorized virtual labs.'

        } else if (
            message.includes('software') ||
            message.includes('program') ||
            message.includes('web developer')
        ) {
            reply = 'Learn programming fundamentals, JavaScript, HTML, CSS, React, Node.js, SQL and Git. Build small applications before developing a complete full-stack project.'

        } else if (
            message.includes('skill') ||
            message.includes('learn')
        ) {
            reply = `Your current level is ${assessment.overall_level}. Your highest-ranked career is ${careerName}. Focus on its technical fundamentals, practise regularly and build projects to demonstrate your abilities.`

        } else {
            reply = `Hello! I am your SkillBridge Career Assistant. Your current skill level is ${assessment.overall_level}, and your highest-ranked career match is ${careerName}. Ask me for a career recommendation, learning roadmap, database guidance, programming help or networking advice.`
        }

        console.log('ASSISTANT RESPONSE TYPE:', 
            reply.includes('ROADMAP') ? 'ROADMAP' : 'GENERAL'
        )

        return res.json({
            status: 'success',
            reply,
            overall_level: assessment.overall_level,
            recommended_career: careerName
        })

    } catch (error) {
        console.error('Assistant error:', error)

        return res.status(500).json({
            message: 'The Career Assistant could not process your question.'
        })
    }
}

module.exports = { chatWithAssistant }
