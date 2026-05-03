# Realtime Election Results App (FastAPI + Next.js + MongoDB)

This workspace contains a complete full-stack realtime election results application.

## Tech Stack

- Frontend: Next.js (App Router), React hooks, Tailwind CSS, Recharts
- Backend: FastAPI (REST + WebSocket)
- Database: MongoDB (Motor)

## Folder Structure

- `backend/` FastAPI app
- `frontend/` Next.js app

## Backend Setup (FastAPI)

1. Open terminal in `backend`.
2. Create and activate virtual environment.
3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Add env file:

```bash
cp .env.example .env
```

5. Ensure MongoDB is running (`mongodb://localhost:27017` by default).
6. Seed sample data:

```bash
python seed/seed.py
```

7. Start backend:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend API: `http://localhost:8000`

## Frontend Setup (Next.js)

1. Open terminal in `frontend`.
2. Install packages:

```bash
npm install
```

3. Add env file:

```bash
cp .env.example .env.local
```

4. Start frontend:

```bash
npm run dev
```

Frontend URL: `http://localhost:3000`

## Implemented API Endpoints

- `GET /results` returns national summary + constituency snapshot list
- `GET /constituency/{id}` returns constituency and candidates
- `POST /update-votes` updates candidate votes and triggers WebSocket broadcast
- `WS /ws/results` realtime stream endpoint for live results updates

## MongoDB Collections

- `constituencies`
- `candidates`
- `results_summary`

## Sample API Testing Commands

```bash
curl http://localhost:8000/results

curl http://localhost:8000/constituency/delhi-central

curl -X POST http://localhost:8000/update-votes \
  -H "Content-Type: application/json" \
  -d '{"constituency_id":"delhi-central","candidate_id":"cand-dc-2","votes":79000,"declare_winner":false}'

curl -X POST http://localhost:8000/update-votes \
  -H "Content-Type: application/json" \
  -d '{"constituency_id":"delhi-central","candidate_id":"cand-dc-2","votes":91000,"declare_winner":true}'
```

## WebSocket Notes

- Frontend opens `ws://localhost:8000/ws/results`
- On vote update, backend broadcasts `results_update`
- Dashboard refreshes summary + chart + constituency table in realtime
- Constituency page refreshes only when its constituency receives an update
