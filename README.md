# PennyWise AI

An expense tracker, built step by step as a learning project.

**Status: Phase 1.** The landing page, app layout, Supabase clients and health
check are in place. There is no login, database or AI yet.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Supabase and Zod.

## Run it locally

You need Node.js 22 or newer.

1. Install the packages: `npm install`
2. Copy `.env.example` to `.env.local` and fill in your Supabase project URL and
   publishable key. The pages work without this step; the health check doesn't.
3. Start the app: `npm run dev`
4. Open http://localhost:3000

Never commit `.env.local`. Git already ignores it.

## Health check

`GET /api/health` asks Supabase whether it is running.

| Status | `supabase` value | Meaning |
| --- | --- | --- |
| 200 | `reachable` | Supabase answered normally |
| 503 | `unreachable` | Supabase didn't answer, or rejected the request |
| 503 | `not_configured` | An environment variable is missing or invalid |

## Folders

| Path | What's inside |
| --- | --- |
| `app/page.tsx` | Landing page |
| `app/(app)/` | Pages that share the sidebar |
| `app/api/health/` | Health check |
| `components/` | Sidebar and empty state |
| `components/ui/` | shadcn/ui components |
| `lib/env.ts` | Environment variable checks |
| `lib/supabase/` | Browser and server Supabase clients |

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```
