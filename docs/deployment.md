# Deployment Notes

## Frontend

Build the frontend:

```bash
cd frontend
npm install
npm run build
```

Deploy `frontend/dist` to a static host such as Netlify, Vercel, Cloudflare Pages, or an Nginx server.

Set `VITE_API_BASE_URL` if the API is hosted on a different domain.

## Backend

Run with Uvicorn:

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

For production, replace the in-memory store with a database such as PostgreSQL or SQLite with SQLAlchemy.
