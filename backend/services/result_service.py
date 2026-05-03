from datetime import datetime, timezone
from typing import Any

from motor.motor_asyncio import AsyncIOMotorDatabase

from models.schemas import VoteUpdateRequest


def _serialize_document(document: dict[str, Any] | None) -> dict[str, Any] | None:
    if not document:
        return None
    if "_id" in document:
        document["_id"] = str(document["_id"])
    return document


async def _get_leading_candidates_by_constituency(
    db: AsyncIOMotorDatabase,
) -> dict[str, dict[str, Any]]:
    candidates = await db.candidates.find({}).to_list(length=None)
    leading_by_constituency: dict[str, dict[str, Any]] = {}

    for candidate in candidates:
        constituency_id = candidate["constituency_id"]
        current = leading_by_constituency.get(constituency_id)
        if current is None or candidate["votes"] > current["votes"]:
            leading_by_constituency[constituency_id] = candidate

    return leading_by_constituency


async def recalculate_summary(db: AsyncIOMotorDatabase) -> dict[str, Any]:
    total_seats = await db.constituencies.count_documents({})
    leading_candidates = await _get_leading_candidates_by_constituency(db)

    won = 0
    leading = 0
    party_distribution: dict[str, int] = {}

    for candidate in leading_candidates.values():
        status = candidate.get("status", "trailing")
        if status == "won":
            won += 1
        elif status == "leading":
            leading += 1

        party = candidate.get("party", "Independent")
        party_distribution[party] = party_distribution.get(party, 0) + 1

    trailing = max(total_seats - won - leading, 0)
    now = datetime.now(tz=timezone.utc)

    summary = {
        "_id": "national_summary",
        "total_seats": total_seats,
        "won": won,
        "leading": leading,
        "trailing": trailing,
        "party_distribution": party_distribution,
        "last_updated": now,
    }

    await db.results_summary.update_one(
        {"_id": "national_summary"}, {"$set": summary}, upsert=True
    )

    return summary


async def get_results_payload(db: AsyncIOMotorDatabase) -> dict[str, Any]:
    summary = await db.results_summary.find_one({"_id": "national_summary"})
    if not summary:
        summary = await recalculate_summary(db)

    leading_candidates = await _get_leading_candidates_by_constituency(db)
    constituencies = await db.constituencies.find({}).to_list(length=None)

    constituency_items: list[dict[str, Any]] = []
    for constituency in constituencies:
        constituency_id = str(constituency["_id"])
        leading_candidate = leading_candidates.get(constituency_id)
        constituency_items.append(
            {
                "id": constituency_id,
                "name": constituency["name"],
                "state": constituency["state"],
                "total_votes": constituency.get("total_votes", 0),
                "last_updated": constituency.get("last_updated"),
                "leading_candidate": leading_candidate.get("name") if leading_candidate else None,
                "leading_party": leading_candidate.get("party") if leading_candidate else None,
                "leading_votes": leading_candidate.get("votes") if leading_candidate else None,
                "leading_status": leading_candidate.get("status") if leading_candidate else None,
            }
        )

    payload = {
        "total_seats": summary["total_seats"],
        "won": summary["won"],
        "leading": summary["leading"],
        "trailing": summary["trailing"],
        "party_distribution": summary["party_distribution"],
        "last_updated": summary["last_updated"],
        "constituencies": sorted(constituency_items, key=lambda item: item["name"]),
    }
    return payload


async def get_constituency_details(
    db: AsyncIOMotorDatabase, constituency_id: str
) -> dict[str, Any] | None:
    constituency = await db.constituencies.find_one({"_id": constituency_id})
    if not constituency:
        return None

    candidates = (
        await db.candidates.find({"constituency_id": constituency_id})
        .sort("votes", -1)
        .to_list(length=None)
    )

    return {
        "constituency": _serialize_document(constituency),
        "candidates": [_serialize_document(candidate) for candidate in candidates],
    }


async def _recalculate_constituency_statuses(
    db: AsyncIOMotorDatabase, constituency_id: str, declare_winner: bool
) -> None:
    candidates = (
        await db.candidates.find({"constituency_id": constituency_id})
        .sort("votes", -1)
        .to_list(length=None)
    )
    if not candidates:
        return

    updates = []
    if declare_winner:
        for index, candidate in enumerate(candidates):
            next_status = "won" if index == 0 else "lost"
            updates.append((candidate["_id"], next_status))
    else:
        winner_exists = any(candidate.get("status") == "won" for candidate in candidates)
        if winner_exists:
            for candidate in candidates:
                next_status = "won" if candidate.get("status") == "won" else "lost"
                updates.append((candidate["_id"], next_status))
        else:
            for index, candidate in enumerate(candidates):
                next_status = "leading" if index == 0 else "trailing"
                updates.append((candidate["_id"], next_status))

    for candidate_id, status in updates:
        await db.candidates.update_one({"_id": candidate_id}, {"$set": {"status": status}})


async def update_votes(db: AsyncIOMotorDatabase, payload: VoteUpdateRequest) -> dict[str, Any]:
    candidate = await db.candidates.find_one(
        {"_id": payload.candidate_id, "constituency_id": payload.constituency_id}
    )
    if not candidate:
        raise ValueError("Candidate not found for this constituency")

    update_fields: dict[str, Any] = {
        "votes": payload.votes,
    }
    if payload.status is not None:
        update_fields["status"] = payload.status

    await db.candidates.update_one({"_id": payload.candidate_id}, {"$set": update_fields})
    await _recalculate_constituency_statuses(
        db, payload.constituency_id, declare_winner=payload.declare_winner
    )

    candidates = await db.candidates.find({"constituency_id": payload.constituency_id}).to_list(length=None)
    total_votes = sum(candidate["votes"] for candidate in candidates)

    await db.constituencies.update_one(
        {"_id": payload.constituency_id},
        {
            "$set": {
                "total_votes": total_votes,
                "last_updated": datetime.now(tz=timezone.utc),
            }
        },
    )

    summary = await recalculate_summary(db)
    constituency_details = await get_constituency_details(db, payload.constituency_id)

    return {
        "summary": {
            "total_seats": summary["total_seats"],
            "won": summary["won"],
            "leading": summary["leading"],
            "trailing": summary["trailing"],
            "party_distribution": summary["party_distribution"],
            "last_updated": summary["last_updated"],
        },
        "constituency": constituency_details,
    }
