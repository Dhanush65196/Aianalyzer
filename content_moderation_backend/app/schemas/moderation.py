from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
from uuid import UUID
from app.models.moderation import ModerationCategory, ModerationStatus

class AnalyzeRequest(BaseModel):
    text: str = Field(..., min_length=1, description="Text content to be moderated")
    user_id: Optional[UUID] = Field(None, description="Optional ID of the user submitting the prompt")
    context: Optional[str] = Field(None, description="Optional contextual information")

class AnalyzeResponse(BaseModel):
    id: UUID
    status: ModerationStatus
    category: ModerationCategory
    confidence_score: float
    reason: str
    timestamp: datetime

class HistoryItem(BaseModel):
    id: UUID
    text: str
    status: ModerationStatus
    category: ModerationCategory
    created_at: datetime

    class Config:
        from_attributes = True

class HistoryResponse(BaseModel):
    total: int
    items: List[HistoryItem]

class AdminModerateRequest(BaseModel):
    new_status: ModerationStatus
    admin_notes: Optional[str] = None
