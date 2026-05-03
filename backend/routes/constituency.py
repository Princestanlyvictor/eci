from fastapi import APIRouter, HTTPException

from db.mongodb import get_database
from services.result_service import get_constituency_details

router = APIRouter(tags=["constituency"])


@router.get("/constituency/{constituency_id}")
async def get_constituency(constituency_id: str) -> dict:
    db = get_database()
    data = await get_constituency_details(db, constituency_id)
    if not data:
        raise HTTPException(status_code=404, detail="Constituency not found")
    return data
