import asyncio
import json
import os
from datetime import datetime
from pathlib import Path

from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient


async def seed_database() -> None:
    load_dotenv(Path(__file__).resolve().parents[1] / ".env")

    mongo_uri = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
    mongo_db = os.getenv("MONGODB_DB", "election_db")

    client = AsyncIOMotorClient(mongo_uri)
    db = client[mongo_db]

    data_path = Path(__file__).resolve().parent / "seed_data.json"
    with data_path.open("r", encoding="utf-8") as file:
        seed_data = json.load(file)

    await db.constituencies.delete_many({})
    await db.candidates.delete_many({})
    await db.results_summary.delete_many({})

    constituencies = seed_data["constituencies"]
    for constituency in constituencies:
        constituency["last_updated"] = datetime.fromisoformat(
            constituency["last_updated"].replace("Z", "+00:00")
        )

    summary = seed_data["results_summary"]
    summary["last_updated"] = datetime.fromisoformat(
        summary["last_updated"].replace("Z", "+00:00")
    )

    await db.constituencies.insert_many(constituencies)
    await db.candidates.insert_many(seed_data["candidates"])
    await db.results_summary.insert_one(summary)

    client.close()
    print("Seed data inserted successfully")


if __name__ == "__main__":
    asyncio.run(seed_database())
