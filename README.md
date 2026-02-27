# TaskManagement App

A full-stack project and task management web application for small businesses.

## Tech Stack
- **Frontend**: React 18 + TypeScript + Vite + TailwindCSS
- **Backend**: .NET 8 ASP.NET Core Web API (Clean Architecture)
- **Database**: PostgreSQL 16
- **Cache**: Redis 7
- **Containerization**: Docker + Docker Compose

## Quick Start

### Prerequisites
- Docker Desktop installed and running

### Run with Docker Compose
1. Clone the repository
2. Copy `.env.example` to `.env` and update values
3. Run:
   ```bash
   docker compose up --build
   ```
4. Access the app:
   - **Frontend**: http://localhost:3000
   - **Backend API**: http://localhost:5000
   - **Swagger UI**: http://localhost:5000/swagger

### Default Admin Account
- Email: `admin@taskmanagement.com`
- Password: `Admin@123`

## Environment Variables

Copy `.env.example` to `.env` and configure:

| Variable | Description | Default |
|----------|-------------|---------|
| `POSTGRES_DB` | Database name | `taskmanagement` |
| `POSTGRES_USER` | Database user | `postgres` |
| `POSTGRES_PASSWORD` | Database password | `postgres` |
| `JWT_KEY` | JWT signing key (min 32 chars) | See .env.example |
| `VITE_API_URL` | Backend API URL | `http://localhost:5000` |

## API Documentation

Swagger UI available at: http://localhost:5000/swagger

### Key Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/users/me` | Get current user |
| GET | `/api/projects` | List projects |
| POST | `/api/projects` | Create project |
| GET | `/api/projects/{id}/tasks` | List project tasks |
| POST | `/api/projects/{id}/tasks` | Create task |
| PATCH | `/api/tasks/{id}/status` | Update task status |
| GET | `/api/dashboard/employee-summary` | Manager dashboard data |
| GET | `/api/employees/{id}/status` | Employee status detail |

## Architecture

```
project-management-app/
├── backend/                 # .NET Clean Architecture
│   ├── src/Domain/          # Entities: User, Project, Task
│   ├── src/Application/     # Use cases, DTOs, services
│   ├── src/Infrastructure/  # EF Core, Postgres, Redis
│   └── src/WebApi/          # Controllers, Program.cs
├── frontend/                # React + Vite
│   └── src/
│       ├── api/             # Axios wrappers
│       ├── components/      # Reusable components
│       ├── pages/           # Page components
│       ├── hooks/           # Custom hooks
│       ├── stores/          # Zustand auth store
│       └── types/           # TypeScript interfaces
├── Dockerfile.backend
├── Dockerfile.frontend
├── docker-compose.yml
└── .github/workflows/ci.yml
```

## Features

### Manager Dashboard
- View all employees' current projects and task status
- Task count breakdown: Todo / In Progress / Done
- Click any employee to see detailed status

### Employee Dashboard
- View personal task list grouped by status
- Update task status (todo → in-progress → done)

### Project Board
- Kanban-style board with drag-and-drop
- Filter by project
- See all tasks with priority and assignee info

### Authentication
- JWT-based with role protection
- Roles: admin, manager, employee