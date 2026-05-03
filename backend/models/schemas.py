from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


CandidateStatus = Literal["leading", "won", "lost", "trailing"]


class Candidate(BaseModel):
    id: str = Field(alias="_id")
    name: str
    party: str
    votes: int
    status: CandidateStatus
    constituency_id: str


class Constituency(BaseModel):
    id: str = Field(alias="_id")
    name: str
    state: str
    total_votes: int
    last_updated: datetime


class ConstituencyDetails(BaseModel):
    constituency: Constituency
    candidates: list[Candidate]


class VoteUpdateRequest(BaseModel):
    constituency_id: str
    candidate_id: str
    votes: int = Field(ge=0)
    status: CandidateStatus | None = None
    declare_winner: bool = False


class SummaryResponse(BaseModel):
    total_seats: int
    won: int
    leading: int
    trailing: int
    party_distribution: dict[str, int]
    last_updated: datetime
    constituencies: list[dict]
