# SakuraStack Job Board

A manually-curated job board built with Next.js, TypeScript, Tailwind, and Prisma.

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Database

Create a PostgreSQL database (Supabase, Neon, or local) and add to `.env`:

```bash
cp .env.example .env
# Edit .env and set DATABASE_URL
```

### 3. Push schema & seed

```bash
npm run db:push
npm run db:seed
```

### 4. Run dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command       | Description                    |
|---------------|--------------------------------|
| `npm run dev` | Start dev server               |
| `npm run build` | Build for production         |
| `npm run db:studio` | Open Prisma Studio       |
| `npm run db:seed` | Seed sample job             |
| `npm run db:push` | Push schema to database     |

## Pages

- `/` — Homepage
- `/jobs` — Job listing
- `/jobs/[slug]` — Job detail
- `/saved` — Saved jobs (auth in Phase 2)
- `/login` — Sign in (auth in Phase 2)
- `/admin` — Admin panel (CRUD in progress)

## Project Plan

See [JOB-BOARD-PROJECT-PLAN.md](./JOB-BOARD-PROJECT-PLAN.md) for the full roadmap.

## Manual steps (deploy, AdSense, env)

See **[MANUAL-STEPS.md](./MANUAL-STEPS.md)** for everything you need to do yourself: env vars, database, deploy to Vercel, AdSense, contact email, and optional custom domain.
