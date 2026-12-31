# SkillBridge – Skill-Gap Assessment and Career Matching Platform

SkillBridge is a web-based platform designed to help students identify their technical skill levels, discover suitable IT career paths, and follow structured learning roadmaps.

## Project Overview

SkillBridge provides students with a skill assessment system and career recommendations based on their assessment results. It also includes a Career Assistant and a learning roadmap to support their professional development.

## Features

- User Registration and Login
- Skill-Gap Assessment
- Career Matching and Recommendations
- AI Career Assistant (rule-based)
- Personalized Learning Roadmap
- Roadmap Progress Tracking
- Responsive User Interface

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- Traditional CSS
- React Router DOM
- Fetch API
- Local Storage

### Backend
- Node.js
- Express.js
- REST APIs
- JSON Web Token (JWT)
- bcryptjs
- MySQL2

### Database
- MySQL

## Project Structure

```text
SkillBridge/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   └── server.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   └── pages/
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
├── .gitattributes
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/MudasirHussain196/SkillBridge-WebTech.git
```

### 2. Backend Setup

```bash
cd SkillBridge-WebTech/backend
npm install
```

Configure your backend environment variables in a `.env` file and connect your MySQL database.

Start the backend:

```bash
node src/server.js
```

Backend URL: `http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd SkillBridge-WebTech/frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## Project Information

**Project Name:** SkillBridge

**Course:** Web Technology (IT-603)

**Program:** BS Information Technology (BSIT)

**Semester:** 5th Semester

**Instructor:** Mam Nabiha Komal

## Team Members

| Name | Roll Number |
|---|---|
| Mudasir Hussain | BSIT-07 |
| M. Abdullah | BSIT-33 |
| M. Naeem | BSIT-21 |

## Project Repository

[SkillBridge-WebTech – GitHub](https://github.com/MudasirHussain196/SkillBridge-WebTech)

---

Developed as a semester project for the BSIT Web Technology course.
