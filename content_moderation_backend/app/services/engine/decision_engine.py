from app.models.moderation import ModerationStatus, ModerationCategory
from app.services.engine.schemas import RuleEngineResult, AIClassifierResult, EngineOutput

class DecisionEngine:
    def __init__(self, block_threshold: float = 0.90, review_threshold: float = 0.70):
        self.block_threshold = block_threshold
        self.review_threshold = review_threshold

    def evaluate(self, rule_result: RuleEngineResult, ai_result: AIClassifierResult = None) -> EngineOutput:
        # 1. Rule Engine absolute overrides
        if rule_result.triggered:
            return EngineOutput(
                status=ModerationStatus.BLOCKED,
                category=rule_result.category,
                confidence=1.0,
                reason=f"Blocked by Rule Engine: {rule_result.reason}",
                flagged_terms=rule_result.flagged_terms
            )

        # 2. AI Classifier evaluation
        if not ai_result:
             # Should not happen in standard flow if rule doesn't trigger
             return EngineOutput(
                status=ModerationStatus.APPROVED,
                category=ModerationCategory.SAFE,
                confidence=1.0,
                reason="Default safety fallback."
             )

        # Apply thresholds
        if ai_result.category == ModerationCategory.SAFE:
            status = ModerationStatus.APPROVED
            # Even if safe confidence is low, we might still approve it or send to review. 
            # Usually, low confidence SAFE implies ambiguity.
            if ai_result.confidence < self.review_threshold:
                 status = ModerationStatus.REVIEW
        else:
            if ai_result.confidence >= self.block_threshold:
                status = ModerationStatus.BLOCKED
            elif ai_result.confidence >= self.review_threshold:
                status = ModerationStatus.REVIEW
            else:
                # Low confidence of violation, we might just approve or review.
                status = ModerationStatus.REVIEW

        return EngineOutput(
            status=status,
            category=ai_result.category,
            confidence=ai_result.confidence,
            reason=ai_result.reason
        )
