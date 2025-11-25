# Architecture & API Contract

## Tech Stack
- **Frontend**: React.js, TailwindCSS, React Query, Recharts, Lucide React
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **AI**: OpenAI API (Embeddings + Chat)
- **Auth**: JWT (Access + Refresh)

## High-Level Architecture
```mermaid
graph TD
    Client[React Client] -->|HTTP/REST| LB[Load Balancer / API Gateway]
    LB --> Server[Node.js Express Server]
    
    subgraph Backend
        Server --> Auth[Auth Service]
        Server --> Jobs[Job Service]
        Server --> AI[AI Matching Service]
        Server --> Analytics[Analytics Service]
    end
    
    subgraph Data Layer
        Auth --> DB[(MongoDB Users)]
        Jobs --> DB[(MongoDB Jobs)]
        Analytics --> DB
    end
    
    subgraph External
        AI --> OpenAI[OpenAI API]
    end
```

## ER Diagram
```mermaid
erDiagram
    USER {
        ObjectId _id
        String email
        String passwordHash
        String role
        String[] skills
        Date createdAt
    }
    JOB {
        ObjectId _id
        String title
        String description
        String company
        String status
        String[] requiredSkills
        ObjectId userId
        Date createdAt
    }
    MATCH {
        ObjectId _id
        ObjectId jobId
        ObjectId userId
        Float score
        String explanation
        Date createdAt
    }

    USER ||--o{ JOB : "applies/tracks"
    USER ||--o{ MATCH : "has"
    JOB ||--o{ MATCH : "has"
```

## API Contract

### Auth
- `POST /api/auth/register` - { email, password, name } -> { token, user }
- `POST /api/auth/login` - { email, password } -> { token, user }
- `POST /api/auth/refresh` - { refreshToken } -> { token }
- `POST /api/auth/logout` - {} -> { message }

### Jobs
- `GET /api/jobs` - ?page=1&limit=10&status=applied -> { data: [], meta: {} }
- `POST /api/jobs` - { title, company, description, status } -> { job }
- `PUT /api/jobs/:id` - { status, ... } -> { job }
- `DELETE /api/jobs/:id` -> { message }

### AI Matching
- `POST /api/match/job/:id` - {} -> { score, explanation }
- `GET /api/match/history` -> { matches: [] }

### Analytics
- `GET /api/analytics/dashboard` -> { applicationsOverTime, statusDistribution, matchRates }
