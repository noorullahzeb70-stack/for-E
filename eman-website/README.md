# Eman — personal learning website

Three pillars (Education, E-Tech, Eman AI) plus a personal login area with
notes (search, save, premium locking) and a profile page.

## Design

- Palette: deep ink navy + warm brass accent + slate paper background
- Type: Space Grotesk (display), Source Serif 4 (body), Caveat (margin annotations), JetBrains Mono (labels)
- Signature element: a left-hand "margin rail," styled like handwritten notes
  in the margin of a notebook — nods to Eman AI acting as a mentor writing
  notes alongside your work.

## What's real vs. placeholder

- **Auth, notes CRUD, search** — fully working, backed by a simple JSON file
  store (no database setup required).
- **Eman AI chat** — fully working if you add an `ANTHROPIC_API_KEY`;
  otherwise it replies with a placeholder message so the UI still works.
- **Paid notes** — the UI/flow is fully built (premium badge, locked note
  previews, upgrade modal). There is **no real payment processor wired up**.
  The "Unlock" button calls a demo-only endpoint that flips a flag on your
  account, clearly labeled as a placeholder — swap in Stripe (or similar)
  later by replacing `POST /api/auth/upgrade-demo`.

## Running it locally

You'll need [Node.js](https://nodejs.org) 18+ installed.

### 1. Backend

```bash
cd backend
cp .env.example .env      # then edit .env if you want real Eman AI replies
npm install
npm run dev
```

Runs on http://localhost:4000.

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Runs on http://localhost:5173 and proxies `/api` requests to the backend.

## Project structure

```
backend/
  server.js         # Express app entry point
  db.js             # tiny JSON-file database (users.json, notes.json)
  middleware/auth.js
  routes/auth.js    # register, login, /me, demo upgrade
  routes/notes.js   # notes CRUD + premium locking
  routes/ai.js      # Eman AI chat (Anthropic API)

frontend/
  src/
    pages/          # Home, Education, E-Tech, Eman AI, Login, Signup, Notes, Profile
    components/      # Navbar, MarginRail, NoteCard, UpgradeModal, ProtectedRoute
    context/AuthContext.jsx
    api.js           # fetch wrapper for the backend
    index.css         # design tokens + all styling
```

## Next steps worth considering

- Swap the JSON-file store for a real database once this is more than a
  personal project (SQLite or Postgres both work well with this structure).
- Wire up a real payment processor (Stripe Checkout is the simplest path)
  in place of `upgrade-demo`.
- Deploy the backend (Render/Railway/Fly.io) and the frontend (Vercel/Netlify),
  pointing the frontend's `/api` proxy at your deployed backend URL.
