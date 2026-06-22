from sqlalchemy.orm import Session
from app.models.moderation import Prompt, ModerationResult, ModerationStatus
from app.schemas.moderation import AnalyzeRequest, AnalyzeResponse, HistoryResponse, HistoryItem
from app.services.engine.moderator import Moderator

class ModerationService:
    def __init__(self, db: Session):
        self.db = db
        self.moderator = Moderator()

    def analyze_text(self, request: AnalyzeRequest) -> AnalyzeResponse:
        # 1. Classify using the Moderation Engine workflow
        engine_output = self.moderator.analyze(request.text)

        # 2. Save Prompt
        db_prompt = Prompt(content=request.text, user_id=request.user_id)
        self.db.add(db_prompt)
        self.db.flush() # Get the prompt ID

        # 3. Save Moderation Result
        db_result = ModerationResult(
            prompt_id=db_prompt.id,
            category=engine_output.category,
            status=engine_output.status,
            confidence_score=engine_output.confidence,
            reason=engine_output.reason,
            flagged_terms=engine_output.flagged_terms,
            model_version="engine-v1"
        )
        self.db.add(db_result)
        self.db.commit()
        self.db.refresh(db_result)

        return AnalyzeResponse(
            id=db_result.id,
            status=db_result.status,
            category=db_result.category,
            confidence_score=db_result.confidence_score,
            reason=db_result.reason,
            timestamp=db_result.processed_at
        )

    def get_history(self, user_id, status: ModerationStatus = None, limit: int = 50, offset: int = 0) -> HistoryResponse:
        query = self.db.query(Prompt, ModerationResult).join(ModerationResult, Prompt.id == ModerationResult.prompt_id)
        
        query = query.filter(Prompt.user_id == user_id)

        if status:
            query = query.filter(ModerationResult.status == status)
            
        total = query.count()
        results = query.order_by(Prompt.created_at.desc()).offset(offset).limit(limit).all()
        
        items = []
        for prompt, result in results:
            items.append(HistoryItem(
                id=result.id,
                text=prompt.content,
                status=result.status,
                category=result.category,
                created_at=prompt.created_at
            ))
            
        return HistoryResponse(total=total, items=items)
