Collaborative Task Manager

A full-stack Task Management Web Application that allows users to create tasks, assign them to other users, and collaborate in real-time.

This project was built as part of a technical assignment to demonstrate frontend, backend, database, authentication, and real-time features, along with live deployment.



Live Project Links

Frontend (Vercel)
👉 https://collaborative-task-manager-ebon.vercel.app

Backend API (Render)
👉 https://task-manager-backend-jiwx.onrender.com

Backend Health Check
👉 https://task-manager-backend-jiwx.onrender.com/health






Features
1. User Authentication

2. User registration and login

3. Passwords are securely hashed using bcrypt

4. JWT-based authentication

5. Only emails ending with @example.com are allowed for registration

6. Task Management

Users can:

1) Create tasks

2) Set task priority and due date

3) Assign tasks to other users

4) Update task status

Each task contains:

- Title

- Description

- Priority (Low, Medium, High, Urgent)

- Status (To Do, In Progress, Review, Completed)

- Due Date

- Creator

- Assigned User

- Real-Time Collaboration

Implemented using Socket.IO

Task updates appear instantly without page refresh

Users receive notifications when a task is assigned to them

Dashboard


The dashboard shows:

1. Tasks assigned to the logged-in user

2. Tasks created by the logged-in user

3. Overdue tasks



Additional features:

1. Filter tasks by status

2. Filter tasks by priority

3. Sort tasks by due date

4. Tech Stack





Frontend

- React (Vite)

- TypeScript

- Axios

- React Hook Form + Zod

- Socket.IO Client

- CSS (Responsive design)

- Backend

- Node.js

- Express

- TypeScript

- Prisma ORM

- PostgreSQL

- JWT Authentication

- bcrypt

- Socket.IO




Deployment

Frontend hosted on Vercel

Backend hosted on Render

Database hosted on Render PostgreSQL






Project Structure
collaborative-task-manager/
 ├── backend/
 ├── frontend/
 └── README.md




API Endpoints (Main)
Authentication
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout



Users
GET /api/users




Tasks
POST   /api/tasks
GET    /api/tasks/assigned
GET    /api/tasks/created
GET    /api/tasks/overdue
PUT    /api/tasks/:id





Environment Variables

Environment files are not committed to GitHub.

Backend .env
DATABASE_URL=
JWT_SECRET=
PORT=





How to Run Locally


- Backend
cd backend
npm install
npx prisma migrate dev
npm run dev



- Frontend
cd frontend
npm install
npm run dev




Notes

Free hosting may take a few seconds to wake up

Real-time features require users to be logged in

Project focuses on core functionality over UI animations




Author

Aaryan Keer
GitHub: https://github.com/AaryanKeer




Status
Core requirements completed
Real-time updates implemented
Live deployment completed