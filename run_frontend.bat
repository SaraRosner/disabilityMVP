@echo off
cd /d %~dp0\frontend
if not exist node_modules (
  npm install
)
if not exist .env (
  echo VITE_API_URL=http://127.0.0.1:8000 > .env
)
npm run dev
