# Local Community — Fullstack (Backend + Frontend)

Local Community is a lightweight platform for neighbors to share services, announce community updates, create and join events, and manage members. This repository contains both the backend (Flask + SQLAlchemy) and the frontend (React + Vite + Tailwind).


hello from ramya
---

## Table of Contents
- Project Overview
- Architecture
- Prerequisites
- Backend (setup & run)
- Frontend (setup & run)
- Environment / Configuration
- Database
- API Overview (main endpoints)
- Development tips
- Testing & linting
- Deployment notes
- Contributing
- License

---

## Project Overview

This monorepo contains two folders:

- `local-community-backend/` — Flask API, JWT authentication, MySQL (SQLAlchemy + PyMySQL).
- `local-community-frontend/` — React (Vite), Tailwind, client UI and API integration.

The app provides:
- User signup/signin with JWT.
- Community info (single community by default).
- Announcements (create, edit, delete — admin-only), viewable by members.
- Events (create, join/leave, list, filter).
- Services (request/offer, accept, join/leave, filter).

## Architecture

- Backend: Flask application with modular controllers (`controllers/`), models (`models/`), and route blueprints (`routes/`). Configuration handled by `config.py` and environment variables.
- Frontend: React with Vite, Tailwind utility classes, API layer in `src/api` that uses an axios instance configured at `src/api/axiosConfig.js`.
- Database: MySQL (schema provided in `local-community-backend/data/schema.sql`).

## Prerequisites

- Node.js >= 18 and npm (or yarn) for the frontend.
- Python 3.10+ and pip for the backend.
- MySQL server (or a compatible MySQL service). Alternatively provide a `DATABASE_URL` for a remote database.

---

## Backend — Setup & Run

1. Open a terminal and go to the backend folder:

```powershell
cd "local-community-backend"
```

2. Create and activate a virtual environment, then install dependencies:

```powershell
python -m venv .venv
. .\.venv\Scripts\Activate.ps1    # PowerShell
pip install -r requirements.txt
```

3. Database: create the database and tables from the schema (adjust MySQL access as needed):

```powershell
# Example (MySQL CLI):
mysql -u root -p < data/schema.sql
```

4. Create a `.env` file in `local-community-backend/` (see `Environment / Configuration` section below).

5. Run the backend:

```powershell
# Option A: direct run
python app.py

# Option B: with FLASK (if you prefer)
# set FLASK_APP=app.py; flask run
```

The API will run on `http://localhost:5000` by default (see `config.py`).

---

## Frontend — Setup & Run

1. Open a new terminal and go to the frontend folder:

```powershell
cd "local-community-frontend"
```

2. Install dependencies and start dev server:

```powershell
npm install
npm run dev
```

3. The Vite dev server runs (by default) at `http://localhost:5173`. The frontend axios config uses `import.meta.env.VITE_API_URL` or falls back to `http://localhost:5000/api`.

To preview a production build:

```powershell
npm run build
npm run preview
```

---

## Environment / Configuration

Backend reads these env vars (via `config.py` / `python-dotenv`):

- `SECRET_KEY` — Flask secret (optional, default present).
- `JWT_SECRET_KEY` — JWT signing key.
- `MYSQL_HOST` — MySQL host (default: `localhost`).
- `MYSQL_USER` — MySQL username (default: `root`).
- `MYSQL_PASSWORD` — MySQL password (optional).
- `MYSQL_DB` — Database name (default: `community_db`).
- `DATABASE_URL` — If set, will override the individual MYSQL_* values.

Example `.env` (backend):

```
SECRET_KEY=change_this
JWT_SECRET_KEY=another_secret
MYSQL_HOST=127.0.0.1
MYSQL_USER=root
MYSQL_PASSWORD=your_db_password
MYSQL_DB=community_db
```

Frontend options:

- `VITE_API_URL` — set in `.env` at frontend root (e.g. `VITE_API_URL=http://localhost:5000/api`).

---

## Database

The database schema is in `local-community-backend/data/schema.sql`. Run it once to create `Community`, `User`, `Service`, `Announcement`, `Event`, and `UserEvent` tables. The backend expects a single community by default, and first user that signs up becomes `admin`.

---

## API Overview

Base path: `/api`

Main blueprints and example endpoints:

- Users: `/api/users`
  - `POST /signup` — create a user (first user becomes admin automatically).
  - `POST /signin` — login, returns `access_token`.
  - `GET /` — list users (JWT required).
  - `GET /<id>` — get user.
  - `PUT /<id>` — update user.
  - `PUT /<id>/role` — change role (admin only).
  - `PUT /change-password` — authenticated users change password.

- Announcements: `/api/announcements`
  - `GET /` — list
  - `POST /` — create (admin only)
  - `GET /<id>`, `PUT /<id>`, `DELETE /<id>` — single announcement actions (admin protected for modifications)

- Events: `/api/events`
  - `GET /` — list (supports `community_id` and filter query params)
  - `POST /` — create
  - `GET /<id>`, `PUT /<id>`, `DELETE /<id>`
  - `POST /<id>/join`, `POST /<id>/leave`

- Services: `/api/services`
  - `GET /` — list (supports `filter` and `status` query params)
  - `POST /` — create (requested/offered)
  - `GET /<id>`, `PUT /<id>`, `DELETE /<id>`
  - `POST /<id>/join`, `POST /<id>/leave`, `POST /<id>/accept`

- Community: `/api/community`
  - `GET /` — get community info
  - `PUT /` — update community info (admin/authorized)

Authentication: JWT via `Flask-JWT-Extended`. Frontend stores `access_token` in `localStorage` and axios attaches it automatically (`src/api/axiosConfig.js`).

---

## Development Tips

- First user who signs up becomes admin for the single community setup.
- To quickly reset data in local dev, re-run the `schema.sql` or drop the database and recreate.
- Use `VITE_API_URL` to point the frontend to a remote or proxied API when needed.
- The frontend globally uses the Montserrat font (see `local-community-frontend/src/index.css`). Tailwind utilities drive most styling.

---

## Testing & Linting

- Frontend linting: `cd local-community-frontend && npm run lint` (ESLint configured in project).
- Backend: no test suite included by default. Use `pytest` or write simple integration tests against endpoints.

---

## Deployment Notes

- Backend: containerize (Docker) or deploy to a PaaS (Heroku, AWS ECS) — ensure env vars and a managed MySQL are configured. Run DB migrations or execute `schema.sql` on the target DB.
- Frontend: build and host static assets (`npm run build`) on Netlify, Vercel, or serve via a static hosting solution; configure `VITE_API_URL` to point to the production API.

---

## Contributing

1. Fork the repository.
2. Create feature branch: `git checkout -b feat/my-feature`.
3. Run and test locally (backend venv & frontend `npm run dev`).
4. Open a pull request with a clear summary of changes.

Please ensure frontend style and Tailwind classes remain consistent. Keep API changes backward compatible when possible.

---

## Useful Commands (PowerShell)

```powershell
# Backend
cd "local-community-backend"
python -m venv .venv
. .\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py

# Frontend
cd "local-community-frontend"
npm install
npm run dev
```

---

## Files of Interest

- Backend: `app.py`, `config.py`, `models/`, `controllers/`, `routes/`, `data/schema.sql`, `requirements.txt`.
- Frontend: `src/`, `src/api/axiosConfig.js`, `src/index.css`, `package.json`, `vite.config.js`.

---

