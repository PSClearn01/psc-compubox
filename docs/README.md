# 📚 CompuBox DB Documentation Portal

Welcome to the documentation portal for the CompuBox Database and Analytics application.

## 📂 Documentation Contents

*   [System Architecture & Developer Setup Guide](file:///home/pscadmin/orca-projects/compubox-database/docs/architecture.md): Full technical breakdown of SvelteKit components, database schemas, scraper engine operations, and local Docker build instructions.

---

## 🚀 Quick Start Guide

### Prerequisites
*   [Docker](https://www.docker.com/) & Docker Compose installed.
*   [Node.js](https://nodejs.org/) v20+ (for local development outside Docker).

### Run with Docker Compose
To build and run the SvelteKit frontend, Node adapter server, and PostgreSQL database:
```bash
docker compose up --build
```
Once initialized, access the dashboard at `http://localhost:3000`.

### Database Initialization
The database table setup and seeding is automatically managed by SvelteKit's [src/hooks.server.ts](file:///home/pscadmin/orca-projects/compubox-database/src/hooks.server.ts) on application launch.
- Local PostgreSQL Connection: `postgresql://postgres:postgres@localhost:5432/compubox`
- Initial Seed: 4 historical fights.
- Pending Queue (Importable via Scraper Portal): 2 fights.
