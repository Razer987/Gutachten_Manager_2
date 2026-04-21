@echo off
setlocal

if not exist .env (
  copy .env.example .env >nul
)

echo [Gutachten Manager] Starte Container...
docker compose up --build -d

if errorlevel 1 (
  echo Fehler beim Starten der Container.
  pause
  exit /b 1
)

echo [Gutachten Manager] API laeuft auf http://localhost:3000
echo [Gutachten Manager] Swagger auf http://localhost:3000/api/docs
start http://localhost:3000/api/docs

endlocal
