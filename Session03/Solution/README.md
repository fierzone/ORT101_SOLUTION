# Team Board

Lightweight full-stack task board built with React, Vite, TypeScript, Express, Prisma, SQLite, and Zod.

## Prerequisites
- Node.js 20+ and npm 10+

## Setup

1. Install dependencies for all workspaces:
   ```bash
   npm install
   ```

2. Create your local environment file from the example:
   ```bash
   cp .env.example server/.env
   ```
   *(On Windows cmd.exe: `copy .env.example server\.env`)*

3. Generate the Prisma client and create the local SQLite database:
   ```bash
   cd server
   npx prisma generate
   npx prisma db push
   cd ..
   ```

## Running the App

Start both the Express API server (`http://localhost:3001`) and the Vite React client (`http://localhost:5173`):

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Useful Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Run client and server concurrently in development mode |
| `npm run build` | Build server and client for production |
| `npm run lint` | Run TypeScript typechecks across workspaces |

## API Endpoints (US-01)

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/health` | Health check |
| `GET` | `/api/tasks` | List all tasks |
| `GET` | `/api/tasks/:id` | Get a single task by ID |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update an existing task |
| `DELETE` | `/api/tasks/:id` | Delete a task |

Validation errors return HTTP `400` with `{ "error": "<message>" }`.
