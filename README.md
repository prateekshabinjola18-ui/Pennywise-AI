# PennyWise AI

An expense tracker, built step by step as a learning project.

**Status: Phase 2.** The landing page, app layout and database are in place.
There is no login, data entry or AI yet.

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

## Database

The tables, security rules and starting data live in `supabase/migrations/`.
Change the database by adding a new migration, never by editing one that has
already been applied or by using the Supabase dashboard.

| Table | What it holds |
| --- | --- |
| `currencies` | Allowed currencies and how many decimals each one has |
| `profiles` | One row per user, with their chosen currency |
| `categories` | Shared default categories and each user's own |
| `transactions` | Income and expenses |
| `budgets` | Monthly limits, for one category or the whole month |

Row Level Security is on for every table, so users can only reach their own rows.

Connect the Supabase CLI once:

```bash
npx supabase login
npx supabase link --project-ref your-project-ref
```

| Task | Command |
| --- | --- |
| Preview new migrations | `npx supabase db push --remote --dry-run` |
| Apply them | `npx supabase db push --remote` |
| Test the security rules | `npx supabase db query --remote --file supabase/tests/phase2.sql` |

The security tests create two test users inside a transaction that is rolled
back, so they leave nothing behind.

After changing the database, update the TypeScript types:

```bash
npm run db:types
```

## Money

Amounts are exact `numeric` values in the database and text in the app, never
JavaScript numbers, which can't hold every decimal exactly. Add and compare
amounts in SQL. When reading an amount, cast it to text: `amount::text`.

- `parseAmount` in `lib/money.ts` checks an amount someone typed.
- `formatMoney` shows it with the right symbol and decimals.

## Folders

| Path | What's inside |
| --- | --- |
| `app/page.tsx` | Landing page |
| `app/(app)/` | Pages that share the sidebar |
| `app/api/health/` | Health check |
| `components/` | Sidebar and empty state |
| `components/ui/` | shadcn/ui components |
| `lib/env.ts` | Environment variable checks |
| `lib/money.ts` | Amount checking and formatting |
| `lib/database.types.ts` | Types generated from the database |
| `supabase/` | Migrations and security tests |
| `lib/supabase/` | Browser and server Supabase clients |

## Checks

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```
