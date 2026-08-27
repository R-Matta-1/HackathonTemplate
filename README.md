# Hackathon Template

A starter template for hackathons with React + PocketBase.

## Stack

- **Frontend**: React 19, Vite, Tailwind CSS, shadcn/ui, React Router
- **Backend**: PocketBase (Go-based, includes auth, database, realtime)
- **Language**: TypeScript-ready

## Project Structure

```
├── back/           # PocketBase backend
│   ├── pb_migrations/  # Database migrations
│   └── pb_data/        # SQLite database
└── front/
    └── hackaathon template/  # React frontend
```

## Getting Started

### Backend (PocketBase)
```bash
cd back
./pocketbase serve
```
Runs on `http://127.0.0.1:8090` with admin UI at `/_/`

### Frontend
```bash
cd "front/hackaathon template"
npm install
npm run dev
```
Runs on `http://localhost:5173`

## Features

- Authentication (email/password)
- Companies, Ideas, Posts collections
- Realtime subscriptions
- Modern UI with shadcn/ui + Tailwind

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | Run oxlint |
| `npm run preview` | Preview production build |