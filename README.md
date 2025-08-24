
# Disability MVP — Clean Full Package (React + FastAPI, SQLite by default)

This package is designed to run **out-of-the-box on Windows** without Docker or PostgreSQL.
Backend uses **SQLite** by default. You can switch to Postgres later via `backend/.env`.

---
## Quick Start

### 1) Backend (one-liner)
```powershell
.un_backend.bat
```
This will:
- create/activate a virtualenv under `backend/.venv`
- install requirements
- run Uvicorn at http://127.0.0.1:8000
Health check: http://127.0.0.1:8000/health  (should return `{"ok": true}`)  
API docs: http://127.0.0.1:8000/docs

### 2) Frontend (one-liner)
```powershell
.un_frontend.bat
```
This will install dependencies (if needed) and start Vite on http://127.0.0.1:5173
The frontend expects the API at `VITE_API_URL` (auto-written to `frontend/.env` as http://127.0.0.1:8000).

---
## Manual Commands (optional)

### Backend (manual)
```powershell
cd backend
python -m venv .venv
. .venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

### Frontend (manual)
```powershell
cd frontend
npm install
# Set the API URL if you want a different port:
# echo VITE_API_URL=http://127.0.0.1:8000 > .env
npm run dev
```

---
## Switching to PostgreSQL later (optional)
- Copy `backend/.env.example` to `backend/.env` and set:
  ```
  DATABASE_URL=postgresql+psycopg://postgres:postgres@127.0.0.1:5432/disability
  CORS_ORIGINS=http://127.0.0.1:5173,http://localhost:5173
  ```
- Make sure Postgres is running and reachable at that URL.
- Restart the backend.

---
## What’s included
- **Backend**: FastAPI + SQLAlchemy; endpoints for cases, intake, uploads, physician-letter generation (Hebrew), committee simulation, export stub.
- **Frontend**: React + Vite + TypeScript; Hebrew UI pages (Dashboard, Intake, Upload, Physician Letter, Committee Simulation, Export).
- **Scripts**: `run_backend.bat`, `run_frontend.bat` for Windows; `.sh` equivalents for Unix.
- **Storage**: Uploaded files saved under `backend/app/storage/<caseId>/`.

---
## Troubleshooting
- Browser can’t connect to API → ensure backend is running (see `run_backend.bat` output) and listening on 127.0.0.1:8000.
- Port 8000 already in use → change the port in the run script or run `uvicorn ... --port 8080` and update `frontend/.env`.
- Unicode issues on Windows terminals → use PowerShell where possible.
