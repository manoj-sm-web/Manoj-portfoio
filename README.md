# Manoj S M — Luxury Portfolio & 3D AI Companion

Personal portfolio website for **Manoj S M** (Web Designer & Full-Stack Developer specializing in 7-day concept-to-launch business websites), featuring a **Three.js 3D spherical AI companion ("Luma")** powered by a secure **Node.js + Express + OpenAI Responses API** backend with real-time SSE streaming.

---

## Architecture

- **Frontend (`src/`)**: React 19, TypeScript, Tailwind CSS v4, Framer Motion, and Three.js (`Luma3DOrb.tsx`).
- **Backend (`server/index.mjs`)**: Express server using the official `openai` SDK (`client.responses.create` with `stream: true`), rate limiting (20 req/min/IP), input validation, 30s timeouts, and SSE streaming.
- **Security**: `OPENAI_API_KEY` is read **exclusively** on the server (`process.env`). Never prefix it with `VITE_` or commit `.env.local`.

---

## Local Setup & Running

### 1. Install Dependencies
```powershell
npm install
```

### 2. Configure Server Environment Variables
Copy `.env.example` to `.env.local` and set your real OpenAI API key:
```powershell
Copy-Item .env.example .env.local
```
Edit `.env.local`:
```env
OPENAI_API_KEY=sk-proj-your-real-key-here
OPENAI_MODEL=gpt-4o-mini
PORT=8787
CORS_ORIGIN=http://localhost:5173,http://localhost:5176,https://manoj-sm-web.github.io
```

### 3. Start the Backend Server
```powershell
npm run server
```
Verify health at `http://localhost:8787/api/health` (`{ "ok": true, "model": "gpt-4o-mini", "configured": true }`).

### 4. Start the Frontend Dev Server
In a second terminal:
```powershell
npm run dev
```
Vite proxies `/api/*` requests automatically to `http://localhost:8787`.

---

## Deployment

### Frontend (GitHub Pages)
GitHub Pages hosts static files only and **cannot** run a private server-side API.
1. Deploy `server/index.mjs` to a Node host (e.g., **Render**, **Railway**, **Fly.io**, or **Vercel**) with `OPENAI_API_KEY`, `OPENAI_MODEL`, and `CORS_ORIGIN=https://manoj-sm-web.github.io` set in that host's environment variables.
2. Add `VITE_API_BASE_URL=https://your-backend-domain.com` as a GitHub Actions repository variable/secret when building for production, or set it in `.github/workflows/deploy.yml` (safe because it is only the public backend URL, never an API key).
3. Push to `main` to trigger `.github/workflows/deploy.yml`.
