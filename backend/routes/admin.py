from fastapi import APIRouter, HTTPException

from db.mongodb import get_database
from models.schemas import VoteUpdateRequest
from services.result_service import update_votes
from services.ws_manager import ws_manager

router = APIRouter(tags=["admin"])


@router.post("/update-votes")
async def update_votes_handler(payload: VoteUpdateRequest) -> dict:
    db = get_database()

    try:
        result = await update_votes(db, payload)
    except ValueError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc

    await ws_manager.broadcast_json(
        {
            "type": "results_update",
            "data": result["summary"],
            "constituency_id": payload.constituency_id,
        }
    )

    return {
        "message": "Votes updated successfully",
        "data": result,
    }
