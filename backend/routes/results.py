from fastapi import APIRouter

from db.mongodb import get_database
from services.result_service import get_results_payload

router = APIRouter(tags=["results"])


@router.get("/results")
async def get_results() -> dict:
    db = get_database()
    return await get_results_payload(db)
