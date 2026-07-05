# Production Deployment Guide — AI Placement Preparation Agent

This guide outlines deployment steps to push your FastAPI backend to Render and your React frontend to Vercel, including SQLite database persistence and CORS security adjustments.

---

## 1. Backend Deployment (Render)

Render is a cloud hosting provider suited for deploying python/FastAPI applications.

### A. Environment Configuration
Create the following environment variables in your Render Dashboard settings tab:
* `DATABASE_URL`: `sqlite:///./placement_agent.db` (For simple SQLite configurations. *Note: Render's filesystem is ephemeral. To prevent data wiping on restarts, configure a Render Disk or switch this string to a managed Postgres instance e.g. `postgresql://user:pass@host:port/db`*).
* `SECRET_KEY`: Generate a secure string (e.g. `openssl rand -hex 32` or similar) to encrypt authentication payloads.
* `ALGORITHM`: `HS256`
* `ACCESS_TOKEN_EXPIRE_MINUTES`: `60`
* `CORS_ORIGINS`: `https://your-frontend-domain.vercel.app` (Match your final Vercel production URL).

### B. Render Web Service Config
* **Environment**: `Python`
* **Build Command**: `pip install -r requirements.txt`
* **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`

---

## 2. Frontend Deployment (Vercel)

Vercel is optimized for building and serving Vite/React static bundles.

### A. Config variables
Configure the following env keys in Vercel:
* `VITE_USE_MOCK`: `false`
* `VITE_API_URL`: `https://your-backend-domain.onrender.com/api` (Point to your active Render URL).

### B. Vercel Project Config
* **Framework Preset**: `Vite`
* **Build Command**: `npm run build`
* **Output Directory**: `dist`
* **Install Command**: `npm install`

### C. Client Router Rewrite Rules
To prevent 404 errors when reloading subroutes (like `/mock-interview` or `/coding`), add a `vercel.json` file in the frontend root directory:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

---

## 3. SQLite Database Persistence Strategy

Since SQLite resides as a local file, any instance scale-down or redeployment on basic Render plans will wipe the database state. 

### Recommended Production Options:
1. **Render Mount Disk**: Attach a `1GB` persistent disk on Render, mount it to `/data`, and modify your `DATABASE_URL` env variable to `sqlite:////data/placement_agent.db`.
2. **Switch to PostgreSQL**: Change your Render database string to Postgres and configure the SQLAlchemy engine. No code changes are required as SQLAlchemy translates statements automatically.
