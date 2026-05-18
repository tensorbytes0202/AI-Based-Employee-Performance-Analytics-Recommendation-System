# AI-Based Employee Performance Analytics & Recommendation System

## Overview
This is a full-stack MERN application that analyzes employee performance data and provides AI-powered recommendations using the OpenRouter AI API.

## Architecture
- **Frontend**: React (Vite), Tailwind CSS, React Router DOM, Axios, Lucide React
- **Backend**: Node.js, Express.js, Mongoose, JWT Authentication, bcryptjs
- **Database**: MongoDB Atlas (or local MongoDB)
- **AI Integration**: OpenRouter API (Gemini/OpenAI compatible)

## Features
- User Authentication (Signup/Login) with JWT.
- Add, View, Search, and Delete Employee Records.
- Track skills, department, experience, and performance score.
- AI-Generated insights for:
  - Promotion Recommendation
  - Skill Improvement
  - Training Suggestions
  - Performance Feedback
- Responsive, modern glassmorphism UI.

## Environment Variables
### Backend (`backend/.env`)
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key
PORT=5000
```

### Frontend (`frontend/.env`)
```
VITE_API_URL=http://localhost:5000/api
```

## Run Locally
1. **Backend**:
   ```bash
   cd backend
   npm install
   npm run dev
   ```

2. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Render Deployment Steps
1. Push the entire repository to GitHub.
2. Go to Render (render.com) and create a **Web Service** for the Backend.
   - Set Build Command: `npm install`
   - Set Start Command: `node server.js`
   - Add Environment Variables (`MONGO_URI`, `JWT_SECRET`, `OPENROUTER_API_KEY`).
3. Create a **Static Site** for the Frontend.
   - Set Build Command: `npm run build`
   - Set Publish Directory: `dist`
   - Add Environment Variable (`VITE_API_URL` pointing to your deployed backend URL).
