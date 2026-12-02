# IdeyaMo — AI Project Idea Generator (PWA)

Installable progressive web app: pick a field, difficulty and preferred tech, and
Gemini generates project titles, objectives, features, tech stacks and a phased
project plan. Saved ideas persist in the browser on this device.

**Stack:** Next.js 16 (App Router) · Vercel (hosting, HTTPS) · Gemini API (`gemini-3.1-flash-lite`, free tier).

## Features

- **PWA**: web app manifest + service worker (cached app shell, offline page, last result cached on-device)
- **Responsive**: mobile one-column → desktop 3-column card grid
- **LLM generation**: 3 ideas per request with objectives, features, tech stack and phased plan
- **History**: saved routes stored locally in the browser (`localStorage`), newest 20 kept

## Setup

### 1. Gemini API key (free)

1. Go to [Google AI Studio → API keys](https://aistudio.google.com/apikey)
2. Create a key, copy it.

### 2. Local run

```bash
cp .env.example .env.local   # add your Gemini key
npm install
npm run dev                  # http://localhost:3000
```

Regenerate PWA icons after branding changes: `npm run icons`

### 3. Deploy to Vercel (HTTPS)

```bash
npm i -g vercel
vercel                       # link/create the project
vercel env add GEMINI_API_KEY
vercel --prod                # live at https://<project>.vercel.app (auto-HTTPS)
```

Or push to GitHub and import the repo at [vercel.com/new](https://vercel.com/new); add the env var in the dashboard.

Verify the PWA: Chrome DevTools → Lighthouse → check **Progressive Web App** (installable, SW active, offline works).

## Notes

- Gemini key stays server-side (`app/api/generate/route.ts`); the browser never sees it.
- Service worker (`public/sw.js`) caches the shell and static assets, never `/api/*`.
- Field notes are device-local; clearing site data removes them, and they are not shared across browsers or devices.
