# Design Document – Patient Portal

## 1. Tech Stack Choices

**Frontend framework**

- React with Vite + TypeScript

**Backend framework**

- Express.js on Node.js

**Database**

- MongoDB via Mongoose

**Scale to 1,000 users**

- Add user accounts and associate documents with userId
- Indexes on userId, createdAt
- Move file storage to S3 or similar
- Add rate limiting, logging, monitoring
- Use managed Mongo cluster, deploy behind reverse proxy with HTTPS

## 2. Architecture Overview

1. Frontend (React) sends requests to `/api` backend.
2. Backend (Express) uses multer to handle file uploads.
3. MongoDB stores document metadata.
4. Local disk (`uploads/`) stores PDF files.

## 3. API Specification

Base URL: `/api`

### POST /documents/upload

- Upload PDF: multipart/form-data field `file`
- Returns 201 with `document` object

### GET /documents

- Returns list of documents (most recent first)

### GET /documents/:id

- Streams the PDF for given document id

### DELETE /documents/:id

- Deletes metadata from DB and PDF file from disk

## 4. Data Flow

- Upload: browser -> POST -> Express/multer -> save file -> save metadata -> return JSON -> refresh list.
- Download: browser opens `GET /documents/:id` -> Express finds doc -> streams file.
- Delete: browser calls DELETE -> Express deletes file + DB record -> frontend removes from state.

## 5. Assumptions

- Single user; no auth.
- Only PDF files, max ~10MB.
- Local disk storage acceptable for this assignment.
- Basic JSON error responses only.
