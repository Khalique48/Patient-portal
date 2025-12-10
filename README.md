# Patient Portal - Full Stack Assignment

A simple patient portal where a single user can:

- Upload PDF documents
- View all uploaded documents
- Download any document
- Delete documents

Built with:

- Frontend: Vite + React + TypeScript
- Backend: Node.js + Express
- Database: MongoDB (via Mongoose)
- File storage: Local `uploads/` folder

## Project Structure

- `frontend/` - Vite + React app (UI)
- `backend/` - Express API + MongoDB + file handling
- `design.md` - Design + architecture + API spec

## Prerequisites

- Node.js (>= 18)
- npm or yarn
- MongoDB running locally or in the cloud (e.g. MongoDB Atlas)

## Setup & Run

### 1. Backend

```bash
cd backend
cp .env.example .env
# Edit .env and set MONGO_URI and PORT if needed

npm install
npm run dev   # or: npm start
```

By default the backend runs on `http://localhost:5000`.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

By default the frontend runs on `http://localhost:5173`.

If needed, set a custom backend URL:

```bash
# frontend/.env
VITE_API_BASE_URL=http://localhost:5000/api
```

## API Endpoints

Base URL: `http://localhost:5000/api`

- `POST /documents/upload` – Upload a PDF file
- `GET /documents` – List all documents
- `GET /documents/:id` – Download a specific document
- `DELETE /documents/:id` – Delete a document
