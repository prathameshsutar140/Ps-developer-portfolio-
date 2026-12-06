# Prathamesh Sutar — Developer Portfolio

Personal developer portfolio for **Prathamesh Sutar** (Computer Engineering Student at **S.E.S. Polytechnic, Solapur**), built with React 19, TypeScript, Tailwind CSS v4, Motion, HTML5 Canvas, and Express.

## Features

- **Interactive Self-Building & Tiny Builder Crew Stage**: Dual-mode hero showcase inspired by self-assembling websites—featuring live collaborative cursors (`Layout`, `Code`, `Style`) that draw wireframes, type code, and pick colors dynamically, plus an interactive HTML5 Canvas micro-construction crew with cranes, welders, and painters.
- **Verified Project Showcase & Development File Inspector**: Flagship builds (*GitHub City 3D*, *AlgoViz Pro*, *CodeBuddy AI*, *FlowVault*, *Brain Matcher*, *Flappy Bird*, *Student ID Generator*, *TaskBuddy / Prathamesh OS Bot*, *TurboCode IDE*, *CampusMate AI*) and academic C/C++/web projects with live `README.md` and root file-tree inspection.
- **Recruiter Dossier & Live Profile `README.md`**: Hiring manager brief, verified CS knowledge base, and live GitHub `README.md` reader/downloader.
- **Live GitHub Integration (`/api/github/overview`)**: Real-time profile metrics, public repository explorer (search, language filter, sort), and 26-week activity heatmap powered by the GitHub REST API (with optional server-side `GITHUB_TOKEN` GraphQL upgrade).
- **Functional Contact Backend (`/api/contact`)**: Rate-limited, server-validated contact endpoint with local JSON logging and optional webhook forwarding (`CONTACT_WEBHOOK_URL`).
- **Dual Theme, Command Palette & Resume**: Persisted Dark/Light mode, keyboard-accessible `⌘K` / `Ctrl+K` Command Palette, custom desktop cursor, printable/downloadable HTML/PDF resume, SEO metadata, and Schema.org JSON-LD.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS v4, Motion, HTML5 Canvas, Lucide React
- **Backend**: Express 4, `tsx`, `dotenv`

## Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env` and fill in optional keys if needed:
   ```bash
   cp .env.example .env
   ```
   - `GITHUB_TOKEN` *(optional, server-side only)*: Increases GitHub API rate limits and enables full GraphQL contribution calendar data.
   - `CONTACT_WEBHOOK_URL` *(optional, server-side only)*: Forwards contact form submissions to a webhook (Discord, Slack, Formspree, etc.).

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   The app and API run together on `http://localhost:3000`.

4. **Type-check & build for production**:
   ```bash
   npm run lint
   npm run build
   ```

5. **Run production server**:
   ```bash
   NODE_ENV=production npm start
   ```

## Vercel Deployment Instructions

### Option A: Static Frontend Deployment (with direct GitHub REST API fallback)
1. Push the repository to GitHub (`prathameshsutar140`).
2. Import the project in **Vercel**.
3. Set **Framework Preset** to **Vite**, **Build Command** to `npm run build`, and **Output Directory** to `dist`.
4. Note: On static-only hosting, `/api/github/overview` automatically falls back to direct public GitHub REST requests in the browser; for `/api/contact` on Vercel, add a `CONTACT_WEBHOOK_URL` serverless function under `api/contact.ts` or connect a form provider.

### Option B: Full-Stack Node Deployment
Deploy on any Node.js 22+ host (Render, Railway, Cloud Run, Fly.io) using:
- **Build Command**: `npm install && npm run build`
- **Start Command**: `NODE_ENV=production npm start`
- **Environment Variables**: `PORT=3000`, optional `GITHUB_TOKEN`, optional `CONTACT_WEBHOOK_URL`.
