# 🥊 CompuBox DB - Project Architecture & Setup Guide

This project is a high-fidelity **SvelteKit Server + Frontend Analytics Dashboard** designed to scrape, store, and visualize round-by-round boxing punch statistics.

---

## 🏗️ Project Architecture

The application is structured as a SvelteKit 2.0 app (using Svelte 5 runes) compiled for standalone production deployments via `@sveltejs/adapter-node`.

```mermaid
graph TD
    Client[Web Browser Client] <-->|HTTP / API| SvelteKit[SvelteKit Node Server]
    SvelteKit <-->|Cheerio / fetch| CompuBox[CompuBox Website]
    SvelteKit <-->|pg client| Postgres[(PostgreSQL Database)]
```

### 📂 File Structure Directory

*   [src/lib/server/db.ts](file:///home/pscadmin/orca-projects/compubox-database/src/lib/server/db.ts): Manages connection pooling to PostgreSQL using `pg.Pool`.
*   [src/lib/server/initDb.ts](file:///home/pscadmin/orca-projects/compubox-database/src/lib/server/initDb.ts): Sets up the relational database tables and handles initial mock seeding.
*   [src/lib/server/mockData.ts](file:///home/pscadmin/orca-projects/compubox-database/src/lib/server/mockData.ts): Core dataset containing 6 detailed boxing match records (round-by-round punch counts).
*   [src/lib/server/scraper.ts](file:///home/pscadmin/orca-projects/compubox-database/src/lib/server/scraper.ts): Contains Cheerio HTML crawler logic with local simulation fallbacks.
*   [src/routes/](file:///home/pscadmin/orca-projects/compubox-database/src/routes/):
    *   [+layout.svelte](file:///home/pscadmin/orca-projects/compubox-database/src/routes/+layout.svelte): Base page structure, styling imports, and sidebar routing using Lucide icons.
    *   [+page.svelte](file:///home/pscadmin/orca-projects/compubox-database/src/routes/+page.svelte): Main analytics dashboard featuring aggregate metrics, recent fights, and dynamic stat counts.
    *   [+page.server.ts](file:///home/pscadmin/orca-projects/compubox-database/src/routes/+page.server.ts): Load function querying aggregate database statistics (total fighters, total fights, average punches thrown/landed).
    *   [fights/](file:///home/pscadmin/orca-projects/compubox-database/src/routes/fights/):
        *   [+page.svelte](file:///home/pscadmin/orca-projects/compubox-database/src/routes/fights/+page.svelte): Bouts list catalog with search and filters.
        *   [+page.server.ts](file:///home/pscadmin/orca-projects/compubox-database/src/routes/fights/+page.server.ts): Retrieves all fights with fighters' associations.
        *   [[id]/+page.svelte](file:///home/pscadmin/orca-projects/compubox-database/src/routes/fights/[id]/+page.svelte): Detailed bout page with round controls, side-by-side comparison tables, and progression lines.
        *   [[id]/+page.server.ts](file:///home/pscadmin/orca-projects/compubox-database/src/routes/fights/[id]/+page.server.ts): Queries individual fight data and round-by-round statistics.
    *   [fighters/](file:///home/pscadmin/orca-projects/compubox-database/src/routes/fighters/):
        *   [+page.svelte](file:///home/pscadmin/orca-projects/compubox-database/src/routes/fighters/+page.svelte): Fighters catalog with search filters and summaries.
        *   [+page.server.ts](file:///home/pscadmin/orca-projects/compubox-database/src/routes/fighters/+page.server.ts): Aggregates global career outcomes.
        *   [[id]/+page.svelte](file:///home/pscadmin/orca-projects/compubox-database/src/routes/fighters/[id]/+page.svelte): Athlete career analytics dashboard showing accuracy ratios.
        *   [[id]/+page.server.ts](file:///home/pscadmin/orca-projects/compubox-database/src/routes/fighters/[id]/+page.server.ts): Retrieves profile details and bout history.
    *   [scraper/](file:///home/pscadmin/orca-projects/compubox-database/src/routes/scraper/):
        *   [+page.svelte](file:///home/pscadmin/orca-projects/compubox-database/src/routes/scraper/+page.svelte): Scraper control panel for initiating live/simulated imports and listing logs.
    *   [api/scraper/](file:///home/pscadmin/orca-projects/compubox-database/src/routes/api/scraper/):
        *   [+server.ts](file:///home/pscadmin/orca-projects/compubox-database/src/routes/api/scraper/+server.ts): Handles GET/POST requests for scraper status/logs and execution triggers.
    *   [global.css](file:///home/pscadmin/orca-projects/compubox-database/src/routes/global.css): Custom dark-theme glassmorphic styling system.

---

## 🗄️ Database Schema Design

The PostgreSQL database contains three normalized tables:

```mermaid
erDiagram
    fighters {
        int id PK
        varchar name UK
        varchar record
        varchar stance
        varchar division
        timestamp created_at
    }
    fights {
        int id PK
        int fighter_a_id FK
        int fighter_b_id FK
        date date
        varchar location
        varchar division
        varchar result
        int total_rounds
        varchar source_url
        timestamp created_at
    }
    round_stats {
        int id PK
        int fight_id FK
        int fighter_id FK
        int round_number
        int jabs_thrown
        int jabs_landed
        int power_thrown
        int power_landed
    }
    fighters ||--o{ fights : "participates as A or B"
    fights ||--|{ round_stats : "has"
    fighters ||--|{ round_stats : "scores"
```

---

## ⚡ Scraper Engine Operations

To guarantee full functionality regardless of internet egress or cloudflare bot blocking:
1.  **Simulated Mode (Default/Offline):**
    *   Fights are divided between a startup database seed (first 4 bouts) and a pending queue (remaining 2 bouts).
    *   Triggering the scraper in simulation mode downloads mock pages, parses them, logs each round inside a retro terminal console, and inserts the bouts into the PostgreSQL database.
    *   The frontend charts and stats counts update dynamically as new bouts are imported.
2.  **Live Mode:**
    *   Queries `https://www.compuboxdata.com/` for recent fight links, loads the HTML, uses `cheerio` to parse tables containing punch Connect/Thrown elements, and parses round metrics.
    *   Gracefully fails and defaults to Simulation Mode if connection timeouts or DNS resolve issues occur.

---

## 🚀 Running the App Locally (Docker Compose)

The application has been packaged with standard Docker configurations. Run the command below from the project directory:

```bash
docker compose up --build
```

### Exposing Endpoints:
*   **Web Dashboard UI:** `http://localhost:3000`
*   **PostgreSQL Port:** `localhost:5432` (Credentials: `postgres` / `postgres`, DB: `compubox`)

---

## 🛠️ Development Diagnostics Check

Type-safety and compiler checks have been performed across the codebase:

```bash
npm run check
```
> [!NOTE]
> Result: `svelte-check found 0 errors` in the application files.
