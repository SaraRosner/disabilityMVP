#!/usr/bin/env bash
set -e
cd "$(dirname "$0")/frontend"
[ -d node_modules ] || npm install
[ -f .env ] || echo "VITE_API_URL=http://127.0.0.1:8000" > .env
npm run dev
