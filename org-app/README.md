# Org App

Full-stack demo: Organisation / Department / Student data on Spring Boot
microservices behind an API gateway, with a React micro-frontend UI.

## Architecture

```
                      ┌─────────────────────┐
                      │   shell (3000)       │  React host, Module Federation
                      │  loads remotes at    │
                      │  runtime             │
                      └──────────┬───────────┘
                 ┌───────────────┴───────────────┐
                 ▼                                ▼
   org-department-mfe (3001)              students-mfe (3002)
   Organisations & Departments UI          Students UI
                 │                                │
                 └───────────────┬────────────────┘
                                  ▼
                       api-gateway (8080)
                     Spring Cloud Gateway
                 ┌────────────────┴────────────────┐
                 ▼                                  ▼
   org-department-service (8081)          student-service (8082)
   Organisation, Department               Student (the "2nd API")
   (Postgres: orgdept_db)                 (Postgres: student_db)
                 │
                 └── WebClient ──────────────────────┘
     (fetches student data live; org-department-service
      never persists students itself)
```

- **api-gateway** — single entry point for the frontend. Routes
  `/api/organisations/**` and `/api/departments/**` to
  `org-department-service`, and `/api/students/**` to `student-service`.
  Also owns CORS for the three frontend origins.
- **org-department-service** — owns Organisation and Department tables
  (Postgres, Flyway-managed). Also exposes aggregate endpoints
  (`/api/organisations/{id}/students`, `/api/departments/{id}/students`)
  that call `student-service` via **WebClient** — it holds no student rows
  of its own.
- **student-service** — the "2nd API". Owns the Student table (separate
  Postgres database). This is the only source of student data in the
  system.
- **frontend** — a micro-frontend architecture using Webpack Module
  Federation: `shell` is the host/router; `org-department-mfe` and
  `students-mfe` are independently buildable/deployable remotes, each
  runnable standalone for local development.

## Prerequisites

- Java 17+, Maven 3.9+
- Node.js 18+
- Docker (for Postgres) — or a local Postgres 16 instance

## 1. Start Postgres

```powershell
docker compose up -d
```

This creates `orgdept_db` and `student_db` in a single Postgres container
(see `infra/postgres-init/01-init-databases.sql`). Each service applies its
own Flyway migrations (with seed data) on startup — no manual schema setup
needed.

## 2. Start the backend services

Each is an independent Maven project — run in three terminals, in this
order (gateway last, since it just proxies):

```powershell
cd backend/student-service; mvn spring-boot:run
cd backend/org-department-service; mvn spring-boot:run
cd backend/api-gateway; mvn spring-boot:run
```

| Service                | Port |
|-------------------------|------|
| student-service          | 8082 |
| org-department-service   | 8081 |
| api-gateway               | 8080 |

Sanity check: `http://localhost:8080/api/organisations` should return the
seeded organisations.

## 3. Start the frontend

Install dependencies once per app, then start all three (each is an
independent app — separate terminals):

```powershell
cd frontend/shell; npm install; npm start
cd frontend/org-department-mfe; npm install; npm start
cd frontend/students-mfe; npm install; npm start
```

| App                 | Port | Role                              |
|----------------------|------|------------------------------------|
| shell                 | 3000 | host — open this one in a browser |
| org-department-mfe    | 3001 | remote (Organisations/Departments) |
| students-mfe           | 3002 | remote (Students)                  |

Open **http://localhost:3000**. The shell composes both remotes at
runtime via Module Federation; each remote can also be opened directly
(e.g. http://localhost:3001) for standalone development.

## Notes

- Database-per-service: `org-department-service` and `student-service`
  each own a separate Postgres database and never share tables — the only
  integration point is the WebClient call / gateway route, matching the
  microservices boundary.
- The gateway URIs for the two backend services can be overridden via the
  `ORG_DEPARTMENT_SERVICE_URL` and `STUDENT_SERVICE_URL` env vars
  (`backend/api-gateway/src/main/resources/application.yml`).
- This is a demo scaffold: no auth, no service discovery (routes are
  static), no containerized deploy — straightforward next steps if you
  want to take it further.
