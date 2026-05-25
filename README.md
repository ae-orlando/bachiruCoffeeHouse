# Barichu Coffee House

A full-stack website for Barichu Coffee House in Karatina, Kenya.

## Project Structure

- `frontend/` - Vite + React customer website
- `backend/` - FastAPI JSON API
- `docs/` - API and deployment notes

## Run The Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Run The Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` and talks to the backend at `http://localhost:8000`.

## Run Everything Together

After dependencies are installed, run this from the project root:

```bash
make dev
```

Or run the script directly:

```bash
./scripts/dev.sh
```
