# Motion Portfolio Workspace

A modern full-stack animation portfolio built with React, Framer Motion, Three.js, Express, and MongoDB.

## Stack

- Frontend: React, Vite, React Router, Framer Motion, Three.js
- Backend: Node.js, Express.js, Mongoose
- Database: MongoDB

## Project structure

```text
.
|-- backend
|   |-- scripts
|   |   `-- seed.js
|   `-- src
|       |-- config
|       |-- controllers
|       |-- middleware
|       |-- models
|       |-- routes
|       `-- utils
|-- database
|   |-- seeds
|   |   |-- animations.json
|   |   `-- projects.json
|   `-- README.md
|-- render.yaml
`-- frontend
    |-- public
    |-- vercel.json
    `-- src
        |-- api
        |-- components
        |   |-- common
        |   |-- layout
        |   `-- sections
        |-- contexts
        |-- hooks
        |-- pages
        |-- styles
        `-- utils
```

## Implemented features

- Animated landing page with Framer Motion and a custom Three.js hero scene
- About, Projects, Animations, Contact, and Admin pages
- Responsive layout with dark/light mode
- Backend API for projects, animations, and contact messages
- MongoDB models for portfolio content and inbound leads
- Admin dashboard form for publishing new projects

## API routes

- `GET /api/projects`
- `POST /api/projects`
- `POST /api/contact`
- `GET /api/animations`
- `GET /api/health`

`POST /api/projects` expects an `x-admin-key` header that matches `ADMIN_DASHBOARD_KEY`.

## Local setup

### 1. Install dependencies

```powershell
npm.cmd install
```

### 2. Create environment files

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

Update these values before running:

- `backend/.env`
  - `PORT`
  - `MONGODB_URI`
  - `CLIENT_URL`
  - `ADMIN_DASHBOARD_KEY`
- `frontend/.env`
  - `VITE_API_BASE_URL`
  - `VITE_ADMIN_DASHBOARD_KEY`

### 3. Start MongoDB

Use a local MongoDB instance or a MongoDB Atlas connection string.

### 4. Seed sample data

```powershell
npm.cmd run seed
```

### 5. Run the full stack locally

```powershell
npm.cmd run dev
```

Default local URLs:

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api`

## Troubleshooting

### PowerShell blocks `npm`

If PowerShell reports that `npm.ps1` cannot be loaded, use `npm.cmd` instead of `npm`.

### MongoDB is not running

If the backend prints:

`Unable to connect to MongoDB at 127.0.0.1:27017`

then either:

1. Start a local MongoDB server on port `27017`, or
2. Replace `MONGODB_URI` in `backend/.env` with a MongoDB Atlas connection string.

You can verify the port from PowerShell with:

```powershell
Test-NetConnection -ComputerName 127.0.0.1 -Port 27017
```

`TcpTestSucceeded` must be `True` before the backend can start.

## Deployment outline

### Backend

1. Provision a MongoDB database.
2. Deploy the `backend/` app to a Node.js host such as Render, Railway, or Fly.io.
3. Configure:
   - `PORT`
   - `MONGODB_URI`
   - `CLIENT_URL`
   - `ADMIN_DASHBOARD_KEY`
4. Confirm `GET /api/health` responds successfully after deployment.

If you use Render, this repo already includes a `render.yaml` blueprint for the API service.

### Frontend

1. Deploy the `frontend/` app to a static host such as Vercel or Netlify.
2. Set:
   - `VITE_API_BASE_URL`
   - `VITE_ADMIN_DASHBOARD_KEY`
3. Point `VITE_API_BASE_URL` at your deployed backend URL, for example `https://your-api.example.com/api`.

If you use Vercel, `frontend/vercel.json` already adds the rewrite needed for React Router SPA routes.

### Recommended production hardening

- Replace the simple admin key with real authentication
- Add image storage for uploads
- Add rate limiting for the contact form
- Add analytics and form notifications
