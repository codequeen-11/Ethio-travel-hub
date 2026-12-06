# Deployment Guide — EthioTravel Hub (Render + Vercel)

This project is a monorepo with:
- **Backend + PostgreSQL**: `backend/` → Deploy on **Render** using [`render.yaml`](./render.yaml)
- **Frontend (TanStack Start)**: `frontend/` → Deploy on **Vercel** using [`frontend/vercel.json`](./frontend/vercel.json)

---

## Step 1: Deploy Backend & PostgreSQL on Render

1. Push your latest `main` branch to GitHub (`origin`: `https://github.com/codequeen-11/Ethio-travel-hub.git`).
2. In the **Render Dashboard**, click **New + → Blueprint**.
3. Connect your `Ethio-travel-hub` GitHub repository. Render will automatically detect `render.yaml` and create:
   - **`ethiotravel-db`** (PostgreSQL database)
   - **`ethiotravel-api`** (NestJS web service from `backend/`, running `npx prisma migrate deploy && npm run start:prod`, health check at `/health`)
4. Once `ethiotravel-api` finishes deploying, copy its live URL (for example: `https://ethiotravel-api.onrender.com`).
5. *(First-time database seed)* Open the **ethiotravel-api → Shell** tab in Render and run:
   ```bash
   npx prisma db seed
   ```
   This seeds the initial tours, certified local guides, stays, transport options, and demo accounts (`traveler@ethiotravel.com`, `demo@ethiotravel.com`, `admin@ethiotravel.com`).
   > Note: Change or disable demo passwords before launching to real users.

---

## Step 2: Prepare & Deploy Frontend on Vercel

1. **Optional/Recommended for TanStack Start SSR on Vercel**:
   If Vercel requires the Nitro adapter for TanStack Start SSR functions, install `nitro` in `frontend/` and add `nitro()` to `frontend/vite.config.ts`:
   ```bash
   cd frontend
   npm install nitro
   ```
   ```ts
   import { nitro } from 'nitro/vite'
   // add nitro() inside plugins: [devtools(), tailwindcss(), tanstackStart(), nitro(), viteReact()]
   ```
2. In the **Vercel Dashboard**, click **Add New → Project** and import `Ethio-travel-hub`.
3. Configure Project Settings:
   - **Root Directory**: `frontend`
   - **Framework Preset**: `TanStack Start` (detected via `frontend/vercel.json`)
   - **Build Command**: `npm run build`
   - **Environment Variables**:
     - `VITE_API_URL` = `https://ethiotravel-api.onrender.com` *(your live Render URL, no trailing slash)*
4. Click **Deploy**. Once live, copy your Vercel URL (e.g. `https://ethiotravel-hub.vercel.app`).

---

## Step 3: Connect CORS on Render

1. Go back to **Render → ethiotravel-api → Environment**.
2. Set `CORS_ORIGIN` to your live Vercel URL (comma-separated if you also add a custom domain):
   ```text
   CORS_ORIGIN=https://ethiotravel-hub.vercel.app
   ALLOW_VERCEL_PREVIEWS=true
   ```
3. Save changes (Render will automatically restart `ethiotravel-api`).

---

## Step 4: Verify Production Deployment

1. Check `https://<your-render-url>/health` → should return `{ "status": "ok", "service": "ethiotravel-hub-api" }`.
2. Check `https://<your-render-url>/tours` → should return your seeded tours JSON.
3. Open `https://<your-vercel-url>` → test `/tours`, `/hotels`, `/guides`, `/plan`, language toggle (`EN | አማ | ORO`), and currency toggle (`$ USD | ብር ETB`).
