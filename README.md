# Gutachten Manager 2 – Backend Core (Schritt 1)

Dies ist der erste, bewusst kleine und testbare Ausbauschritt des Gutachten-Managers.

## Enthalten in Schritt 1
- NestJS Backend-Grundgerüst
- PostgreSQL über Prisma
- `/health` Endpoint inkl. DB-Check
- Zentrales Logging (Console + tägliche Log-Dateien unter `logs/`)
- Globales Request- und Exception-Logging
- Docker-Setup für lokale Entwicklung mit Docker Desktop
- `STARTEN.bat` für Windows-Start
- Swagger unter `/api/docs`

## Schnellstart (Windows)
1. Docker Desktop starten
2. `STARTEN.bat` per Doppelklick ausführen
3. Browser öffnet `http://localhost:3000/api/docs`

## Schnellstart (CLI)
```bash
cp .env.example .env
npm ci
npx prisma generate
npx prisma migrate dev --name init
npm run start:dev
```

## Debug-Logging für Support
Wenn etwas nicht funktioniert, schicke bitte:
1. Inhalt aus `logs/application-YYYY-MM-DD.log`
2. Ausgabe von `docker compose logs api --tail=200`
3. Die `x-request-id` aus der API-Antwort (Header)

Dann kann ich den Fehler reproduzierbar analysieren.

## Nächster Schritt (geplant)
- Modul `cases` (Gutachten) mit CRUD + Workflow-Statusmaschine
- Aktenzeichen-Generator (transaktionssicher)
