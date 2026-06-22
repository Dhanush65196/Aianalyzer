from pydantic import BaseModel
from typing import Optional, List
from app.models.moderation import ModerationCategory, ModerationStatus

class RuleEngineResult(BaseModel):
    triggered: bool
    category: Optional[ModerationCategory] = None
    reason: Optional[str] = None
    flagged_terms: List[str] = []

class AIClassifierResult(BaseModel):
    category: ModerationCategory
    confidence: float
    reason: str

class EngineOutput(BaseModel):
    status: ModerationStatus
    category: ModerationCategory
    confidence: float
    reason: str
    flagged_terms: List[str] = []
