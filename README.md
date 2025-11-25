# AI-Powered Job Tracker SaaS

A production-grade, full-stack job tracking application with AI-powered job matching and real-time analytics.

## Features
- **Job Tracking**: Kanban-style board (list view implemented) to track applications.
- **AI Matching**: OpenAI-powered analysis of job descriptions vs. user skills.
- **Real-time Analytics**: Dashboard with KPIs and trend charts.
- **Authentication**: Secure JWT-based auth with refresh tokens.

## Tech Stack
- **Frontend**: React, TailwindCSS, React Query, Recharts
- **Backend**: Node.js, Express, MongoDB
- **AI**: OpenAI API

## Setup Instructions

### Prerequisites
- Node.js (v14+)
- MongoDB (Local or Atlas)
- OpenAI API Key

### Backend Setup
1. Navigate to `backend`:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` file (see `.env.example` or use provided defaults):
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/ai-job-tracker
   JWT_SECRET=your_secret
   JWT_REFRESH_SECRET=your_refresh_secret
   OPENAI_API_KEY=your_openai_key
   ```
4. Start server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to `frontend`:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm run dev
   ```

## API Documentation
See [docs/architecture.md](docs/architecture.md) for details.
