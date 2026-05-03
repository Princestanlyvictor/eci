import os

from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase

mongo_client: AsyncIOMotorClient | None = None


def get_database_name() -> str:
    return os.getenv("MONGODB_DB", "election_db")


def get_mongo_uri() -> str:
    return os.getenv("MONGODB_URI", "mongodb://localhost:27017")


async def connect_to_mongo() -> None:
    global mongo_client
    if mongo_client is not None:
        return

    mongo_client = AsyncIOMotorClient(get_mongo_uri())
    await mongo_client.admin.command("ping")


async def close_mongo_connection() -> None:
    global mongo_client
    if mongo_client is not None:
        mongo_client.close()
    mongo_client = None


def get_database() -> AsyncIOMotorDatabase:
    if mongo_client is None:
        raise RuntimeError("MongoDB client is not initialized")
    return mongo_client[get_database_name()]
