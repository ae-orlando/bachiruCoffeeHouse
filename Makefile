.PHONY: dev test build

dev:
	./scripts/dev.sh

test:
	cd backend && ./.venv/bin/python -m pytest

build:
	cd frontend && npm run build
