# Rust Mastery Lab

An opinionated Rust learning application for experienced full-stack developers. Guided curriculum (levels 0–20), Code Lab with Monaco, mock code execution, compiler error coach, spaced repetition, and project-based milestones.

## Prerequisites

- Node.js 20+
- Docker (for PostgreSQL)

## Setup

```bash
cp .env.example .env
docker compose up -d
npm install
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Authentication

Create an account at `/register` or sign in at `/login`. Progress, quizzes, exercises, and analytics are stored per user. New accounts start at **0%** with only Level 0 unlocked.

Generate `AUTH_SECRET` for production:

```bash
openssl rand -base64 32
```

## Deploy on Vercel

1. Push this repo to GitHub and import it in [Vercel](https://vercel.com/new).
2. Add a **Neon** (or other) Postgres integration and set `DATABASE_URL` for Production and Preview.
3. Set `AUTH_SECRET` (same command as above) in Vercel project settings.
4. Deploy — `npm run build` runs `prisma migrate deploy` automatically.
5. Seed the curriculum once against production:

```bash
vercel env pull .env.production.local --environment=production
DATABASE_URL="$(grep DATABASE_URL .env.production.local | cut -d= -f2- | tr -d '\"')" npm run prisma:seed
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Next.js dev server |
| `npm run build` | Generate Prisma client and production build |
| `npm run lint` | ESLint |
| `npm run prisma:migrate` | Apply migrations |
| `npm run prisma:seed` | Seed curriculum and demo progress |
| `npm run db:reset` | Reset DB, migrate, and seed |

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 + shadcn/ui
- PostgreSQL + Prisma ORM 7
- Monaco Editor (in-browser Rust editing)
- Mock `CodeRunner` (swap for Playground API / WASM later)

## Main routes

- `/dashboard` — progress, daily mission, weak concepts
- `/roadmap` — levels 0–20 skill tree
- `/level/[slug]` — lessons, exercises, project
- `/lab/[exerciseSlug]` — Code Lab
- `/compiler-coach` — paste rustc errors
- `/concepts` — concept library
- `/projects` — project builder
- `/analytics` — skill radar and activity
- `/review` — spaced repetition queue

## Curriculum sources

Aligned with [The Rust Book](https://doc.rust-lang.org/book/), [Rust Learn](https://www.rust-lang.org/learn/), [Rustlings](https://github.com/rust-lang/rustlings), [Rust by Example](https://doc.rust-lang.org/rust-by-example/), [The Cargo Book](https://doc.rust-lang.org/cargo/), and [Tokio tutorial](https://tokio.rs/tokio/tutorial).

## Seeded content

- 21 levels, 63 lessons, 92 concepts
- 74 exercises, 110 quiz questions, 12 projects
- 30 daily missions, compiler error examples (E0382, E0502, etc.)
- Demo user with realistic progress on level 2
