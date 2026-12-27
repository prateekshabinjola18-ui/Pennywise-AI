# PennyWise AI

An expense tracker, built step by step as a learning project.

**Status: Phase 1.** The landing page, app layout, Supabase clients and health
check are in place. There is no login, database or AI yet.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Supabase and Zod.

## Run it locally

You need Node.js 22 or newer and a free [Supabase](https://supabase.com) project.

1. Install the packages:

   ```bash
   npm install
   ```

2. Create your settings file by copying the example:

   ```bash
   cp .env.example .env.local
   ```

3. Open `.env.local` and fill in both values from your Supabase project:

   | Variable | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | The project URL, like `https://your-project.supabase.co` |
   | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | The publishable key, which starts with `sb_publishable_` |

   Both values are visible in the browser, so never use a secret or
   `service_role` key. Git ignores `.env.local`; never commit it.

4. Start the app, then open http://localhost:3000:

   ```bash
   npm run dev
   ```

The pages work without steps 2 and 3, but the health check doesn't.

## Health check

With the app running, open http://localhost:3000/api/health. A working setup
returns:

```json
{ "status": "ok", "supabase": "reachable" }
```

This shows that Supabase Auth is reachable and accepts your key. It doesn't test
the database.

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
