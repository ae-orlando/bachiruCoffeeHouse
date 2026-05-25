#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BACKEND_DIR="$ROOT_DIR/backend"
FRONTEND_DIR="$ROOT_DIR/frontend"

cleanup() {
  jobs -p | xargs -r kill
}

trap cleanup EXIT INT TERM

if [ ! -x "$BACKEND_DIR/.venv/bin/uvicorn" ]; then
  echo "Backend dependencies are missing. Run:"
  echo "  cd backend && python -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt"
  exit 1
fi

if [ ! -d "$FRONTEND_DIR/node_modules" ]; then
  echo "Frontend dependencies are missing. Run:"
  echo "  cd frontend && npm install"
  exit 1
fi

echo "Starting backend on http://127.0.0.1:8000"
(cd "$BACKEND_DIR" && ./.venv/bin/uvicorn app.main:app --reload --host 127.0.0.1 --port 8000) &

echo "Starting frontend on http://127.0.0.1:5173"
(cd "$FRONTEND_DIR" && npm run dev -- --host 127.0.0.1) &

wait
