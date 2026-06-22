# Deployment & Production Readiness Guide

## Architecture Overview
The platform runs on a modern containerized microservices architecture using Docker.

```mermaid
graph TD
  User((User)) --> |HTTPS/REST| Frontend(React + Nginx :3000)
  Frontend --> |API Calls + JWT| Backend(FastAPI + Uvicorn :8000)
  Backend --> |SQLAlchemy| DB[(PostgreSQL :5432)]
  Backend --> |HTTP JSON| Gemini[Google Gemini LLM]
```

## Security Hardening
- **Authentication:** JWT Bearer tokens implemented. All moderation/history routes require a valid user account.
- **Passwords:** Handled strictly via Passlib `bcrypt` hashing.
- **Database Resilience:** Docker Compose natively waits for the PostgreSQL healthcheck to pass before booting the FastAPI app, preventing startup crashes.

## Running the Application
The entire environment has been unified under `docker-compose`. You no longer need to manage virtual environments or local node servers manually.

```bash
docker-compose up --build -d
```
- Frontend will be available at `http://localhost:3000`
- Backend API Docs (Swagger) at `http://localhost:8000/docs`

The backend container will automatically run `alembic upgrade head` on startup to ensure all PostgreSQL tables are created.

## API Documentation
Once running, interactive API documentation is automatically generated and accessible via Swagger UI at `http://localhost:8000/docs`.
- **POST /api/v1/auth/register:** Register a new user.
- **POST /api/v1/auth/login:** Receive a JWT token.
- **POST /api/v1/moderate:** Send text for AI classification.
- **GET /api/v1/history:** Retrieve past user prompts.

## Future Testing Scope
For continued CI/CD, the backend supports `pytest`. An integration testing suite can be mounted locally before pushing images to production registries.
