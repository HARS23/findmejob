# FindMeJob

FindMeJob is a full-stack job search application that helps users discover opportunities, review job details, manage their profile, and track application progress. The project combines a React-based frontend with a Node.js/Express backend for a simple end-to-end experience.

## What this project does

- Lets users browse job listings and view details
- Supports application tracking for jobs the user is interested in
- Provides a profile area for managing personal information
- Includes backend APIs for job-related data and user interactions

## Project structure

- frontend/: React application for the user interface
- backend/: Node.js API server and supporting services
- docs/: documentation and supporting materials

## Tech stack

- Frontend: React, React Router, Vite, Axios
- Backend: Node.js, Express, JWT, LowDB
- Data: JSON-based local storage for development simplicity

## Getting started

### Prerequisites

- Node.js 18 or newer
- npm 9 or newer
- Git

### Install dependencies

1. Install backend dependencies
   ```bash
   cd backend
   npm install
   ```

2. Install frontend dependencies
   ```bash
   cd ../frontend
   npm install
   ```

### Run locally

Start the backend:
```bash
cd backend
npm start
```

Start the frontend in a separate terminal:
```bash
cd frontend
npm run dev
```

The frontend will typically be available at http://localhost:5173 and the backend at http://localhost:5000.

## Environment variables

Create an environment file in the backend folder if the app requires secrets or API tokens. A typical setup includes values such as:

```env
PORT=5000
JWT_SECRET=your_jwt_secret_here
```

## Notes

This repository is intended as a starter project for a job-search experience. You can extend it with authentication, database integration, resume parsing, or live job scraping services as needed.

## License

This project is provided for learning and development purposes.
