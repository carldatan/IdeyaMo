# IdeyaMo — AI Project Idea Generator (PWA)

Installable progressive web app: pick a field, difficulty and preferred tech, and
Gemini generates project titles, objectives, features, tech stacks and a phased
project plan. Saved ideas persist in Supabase.

**Stack:** Next.js 16 (App Router) · Supabase (Postgres) · Vercel (hosting, HTTPS) · Gemini API (`gemini-3.8-flash`, free tier).

## Features

- **PWA**: web app manifest + service worker (cached app shell, offline page, last result cached on-device)
- **Responsive**: mobile one-column → desktop 3-column card grid
- **LLM generation**: 3 ideas per request with objectives, features, tech stack and phased plan
- **History**: anonymous shared history in Supabase (RLS insert/read for anon key only)

## Setup

### 1. Gemini API key (free)

1. Go to [Google AI Studio → API keys](https://aistudio.google.com/apikey)
2. Create a key, copy it.

### 2. Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Open **SQL Editor**, paste and run [`supabase/schema.sql`](supabase/schema.sql)
3. Copy **Project URL** and **anon key** from *Project Settings → API*

Note: without auth the history is shared/global (everyone sees saved ideas). Add Supabase Auth if you need per-user history.

### 3. Local run

```bash
cp .env.example .env.local   # fill in the 3 keys
npm install
npm run dev                  # http://localhost:3000
```

Regenerate PWA icons after branding changes: `npm run icons`

### 4. Deploy to Vercel (HTTPS)

```bash
npm i -g vercel
vercel                       # link/create the project
vercel env add GEMINI_API_KEY
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel --prod                # live at https://<project>.vercel.app (auto-HTTPS)
```

Or push to GitHub and import the repo at [vercel.com/new](https://vercel.com/new); add the three env vars in the dashboard.

Verify the PWA: Chrome DevTools → Lighthouse → check **Progressive Web App** (installable, SW active, offline works).

## Notes

- Gemini key stays server-side (`app/api/generate/route.ts`); the browser never sees it.
- Service worker (`public/sw.js`) caches the shell and static assets, never `/api/*`.
- History is global by design (no auth) — marked as the upgrade path in code.
