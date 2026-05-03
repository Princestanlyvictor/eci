import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from db.mongodb import close_mongo_connection, connect_to_mongo
from routes.admin import router as admin_router
from routes.constituency import router as constituency_router
from routes.results import router as results_router
from routes.websocket import router as websocket_router


@asynccontextmanager
async def lifespan(_: FastAPI):
    await connect_to_mongo()
    yield
    await close_mongo_connection()


app = FastAPI(title="Election Results API", version="1.0.0", lifespan=lifespan)

allowed_origins = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(results_router)
app.include_router(constituency_router)
app.include_router(admin_router)
app.include_router(websocket_router)


@app.get("/health")
async def health_check() -> dict:
    return {"status": "ok"}
