# Task + Comments Progress Analyzer

This project analyzes a Taiga task (description, comments, and updates) and generates a project progress report using an LLM in a **single API call**.

The analysis includes:
- Current progress
- Work completed
- Work pending
- Open questions or blockers
- Estimated time to complete

---

## Tech Stack

### Backend
- Node.js
- Express.js
- Axios
- Groq LLM
- Taiga REST API

### Frontend
- React (Vite)
---

## Prerequisites

- Node.js (v18+ recommended)
- npm
- Groq API key

---

## Environment Variables

Create a `.env` file inside the `backend` folder.

```env
GROQ_API_KEY=your_groq_api_key_here
PORT=5000
```

## Run Backend
```
cd backend
npm install
node index.js
```

## Backend will start at:
```
http://localhost:5000
```


## Run Frontend
```
cd frontend
npm install
npm run dev
```

## Frontend will start at:
```
http://localhost:5173
```

## Author
Syed Amanullah Wasti

Software Developer

MERN • Backend • LLM Integration
