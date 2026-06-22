from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app.api.dependencies import get_db, get_current_user
from app.schemas.moderation import AnalyzeRequest, AnalyzeResponse, HistoryResponse
from app.models.moderation import ModerationStatus, User
from app.services.moderation_service import ModerationService

router = APIRouter()

@router.post("/moderate", response_model=AnalyzeResponse)
def moderate_content(
    request: AnalyzeRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    service = ModerationService(db)
    request.user_id = current_user.id
    return service.analyze_text(request)

@router.get("/history", response_model=HistoryResponse)
def get_prompt_history(
    status: ModerationStatus = None,
    limit: int = Query(50, ge=1, le=100),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    service = ModerationService(db)
    return service.get_history(user_id=current_user.id, status=status, limit=limit, offset=offset)
