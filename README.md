# Task Manager - Full Stack Technical Assignment

A small full stack Task Manager app built with React on the frontend and Express on the backend.

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Storage: In-memory array (no database)

## Project Structure

- frontend: React app
- backend: Express REST API

## Implemented Features

### Frontend

- View all tasks
- Add a new task
- Mark task as completed or incomplete
- Delete a task
- Loading and error states
- Filter tasks by status (All, Pending, Completed)

### Backend

- REST API endpoints:
  - GET /tasks
  - POST /tasks
  - PATCH /tasks/:id
  - DELETE /tasks/:id
- Validation for request payloads
- Clear JSON response structure
- 404 handler and global error handler

## Task Data Model

{
"id": "uuid",
"title": "string",
"completed": false,
"createdAt": "ISO date string"
}

## Setup and Run

1. Install backend dependencies

cd backend
npm install

2. Install frontend dependencies

cd ../frontend
npm install

3. Run backend (from backend folder)

npm run dev

Backend URL: http://localhost:3001

4. Run frontend (from frontend folder)

npm run dev

Frontend URL: http://localhost:5173

## Quick Demo Steps

1. Start backend and frontend.
2. Add 2 tasks.
3. Mark one task as completed.
4. Filter by Pending and Completed.
5. Delete one task.

## API Examples

### Create task

Request

POST /tasks
{
"title": "Buy milk"
}

Success response (201)

{
"success": true,
"data": {
"id": "...",
"title": "Buy milk",
"completed": false,
"createdAt": "..."
}
}

### Get all tasks

Request

GET /tasks

Success response (200)

{
"success": true,
"data": []
}

### Update task status

Request

PATCH /tasks/:id
{
"completed": true
}

Success response (200)

{
"success": true,
"data": {
"id": "...",
"title": "Buy milk",
"completed": true,
"createdAt": "..."
}
}

### Delete task

Request

DELETE /tasks/:id

Success response (200)

{
"success": true,
"message": "Task deleted successfully."
}

### Validation error example

Request

POST /tasks
{
"title": ""
}

Error response (400)

{
"success": false,
"error": "Title is required and must be a non-empty string."
}

## Scripts

### Backend

- npm run dev
- npm run start
- npm run test

### Frontend

- npm run dev
- npm run build
- npm run preview

## Tests

Backend includes a small API test file that verifies:

- task creation
- validation for empty title
- status update

Run from backend folder:

npm run test

## Optional Bonus Coverage

- Implemented: task filtering by completed and incomplete
- Not implemented: persistence after refresh, Docker

## Assumptions and Trade-offs

- In-memory storage keeps implementation small and fast.
- Data resets when backend restarts.
- Focus is on functionality, API integration, and readable structure over advanced UI design.
- CORS is configured for local frontend origin http://localhost:5173
