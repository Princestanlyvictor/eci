# Election Results Backend (FastAPI)

## Features

- FastAPI REST APIs for summary and constituency data
- WebSocket endpoint for realtime updates
- MongoDB integration via Motor
- Modular project structure (`routes`, `services`, `models`, `db`)

## Project Structure

- `main.py`
- `routes/`
- `services/`
- `models/`
- `db/`
- `seed/`

## Setup

1. Create and activate a Python virtual environment.
2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Configure environment:

```bash
cp .env.example .env
```

4. Start MongoDB locally (or set `MONGODB_URI` to your hosted MongoDB).
5. Seed sample data:

```bash
python seed/seed.py
```

6. Run backend server:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## API Endpoints

- `GET /results`
- `GET /constituency/{id}`
- `POST /update-votes`
- `WS /ws/results`

## Update Votes Payload Example

```json
{
  "constituency_id": "delhi-central",
  "candidate_id": "cand-dc-2",
  "votes": 79000,
  "declare_winner": false
}
```

## cURL API Testing

```bash
curl http://localhost:8000/results
curl http://localhost:8000/constituency/delhi-central
curl -X POST http://localhost:8000/update-votes \
  -H "Content-Type: application/json" \
  -d '{"constituency_id":"delhi-central","candidate_id":"cand-dc-2","votes":79000,"declare_winner":false}'
```
