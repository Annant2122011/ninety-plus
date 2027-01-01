# NINETY+

NINETY+ is an independent FC Mobile information hub for player cards, ratings, news, events, redeem codes, and a published squad.

## Stack

- Next.js App Router, React, TypeScript, and Tailwind CSS
- Neon PostgreSQL for published content
- v0 CMS Markdown files as a development and recovery fallback
- Vercel Analytics in production

The AI assistant and AI studio are intentionally paused while the core product is stabilized.

## Local development

1. Install Node.js 20+ and pnpm 12.
2. Install dependencies with `pnpm install`.
3. Copy `.env.example` to `.env.local`.
4. Add a pooled Neon connection string to `DATABASE_URL`. Leave it unset to use the Markdown fallback.
5. Run `pnpm dev`.

## Database

The schema is in `db/migrations/0001_content_entries.sql`. Published content is stored in one collection-aware table with a unique (collection, slug) constraint and indexes for collection reads and JSON data.

Public application reads use a dedicated read-only Postgres role. Do not use the Neon owner connection in the deployed application. Keep connection strings in hosting environment settings; never commit secrets.

The existing `.v0-cms/` Markdown content remains the fallback if Neon is not configured or its read endpoint is unavailable. An empty Neon collection is treated as intentionally empty, not as a signal to silently restore old content.

## Verification

- `pnpm typecheck` — strict TypeScript check
- `pnpm build` — production Next.js build
- `GET /api/health` — reports whether Neon is connected or the Markdown fallback is active

## Content model

Supported collections: `site`, `news`, `players`, `events`, `codes`, and `lineups`.

The AI API is disabled during this phase. Editorial write permissions and authentication are not exposed until a proper authenticated admin workflow is added.
