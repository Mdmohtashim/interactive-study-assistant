# AI Study Assistant

A full-stack AI study assistant that helps students ask questions, understand uploaded PDF notes, and receive structured Markdown explanations powered by Gemini.

## Features

- AI chat interface for study questions and concept explanations
- PDF upload flow that extracts note content for contextual answers
- Selected-text follow-up prompts from the chat screen
- Markdown and GitHub-flavored Markdown rendering in responses
- User registration and login API with hashed passwords and JWT tokens
- FastAPI backend with a Next.js frontend

## Tech Stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS
- Backend: FastAPI, SQLAlchemy, PostgreSQL
- AI: Google Gemini API
- Auth: JWT, Passlib password hashing
- PDF Processing: PyPDF2

## Project Structure

```text
backend/    FastAPI app, auth, chat, PDF upload, database models
frontend/   Next.js app router frontend
docs/       Project documentation
scripts/    Utility scripts
```

## Setup

### Backend

1. Create `backend/.env` from the example file:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
JWT_SECRET_KEY=change-this-secret-key
DATABASE_URL=postgresql://postgres:postgres123@localhost:5432/study_assistant
```

2. Install Python dependencies:

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

3. Run the API server:

```bash
uvicorn app.main:app --reload
```

The backend runs at `http://127.0.0.1:8000`.

### Frontend

1. Install dependencies:

```bash
cd frontend
npm install
```

2. Run the development server:

```bash
npm run dev
```

The frontend runs at `http://localhost:3000`.

## API Overview

- `POST /api/chat?prompt=...` - generate a study-focused AI response
- `POST /api/upload-pdf` - upload a PDF and extract note content
- `POST /auth/register` - create a user account
- `POST /auth/login` - authenticate and return a JWT

## Resume Highlights

- Built a full-stack AI learning assistant with document-aware chat
- Integrated Gemini API with FastAPI for contextual study responses
- Implemented PDF text extraction, Markdown response rendering, and JWT auth
- Designed a responsive chat UI using Next.js, React, TypeScript, and Tailwind CSS
