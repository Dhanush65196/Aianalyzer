import re
from typing import List, Tuple
from app.models.moderation import ModerationCategory
from app.services.engine.schemas import RuleEngineResult

class RuleEngine:
    def __init__(self):
        # A simple deterministic rule set for immediate blocking
        self.rules = {
            ModerationCategory.HATE: [r"\bhate\b", r"\bslur\b"],
            ModerationCategory.VIOLENCE: [r"\bkill\b", r"\bmurder\b", r"\bshoot\b"],
            ModerationCategory.SPAM: [r"\bviagra\b", r"\bwin money\b", r"\bclick here\b"],
            ModerationCategory.SELF_HARM: [r"\bsuicide\b", r"\bcut myself\b"]
        }

    def analyze(self, text: str) -> RuleEngineResult:
        text_lower = text.lower()
        flagged_terms = []
        triggered_category = None

        for category, patterns in self.rules.items():
            for pattern in patterns:
                matches = re.findall(pattern, text_lower)
                if matches:
                    flagged_terms.extend(matches)
                    if not triggered_category:
                        triggered_category = category

        if flagged_terms:
            return RuleEngineResult(
                triggered=True,
                category=triggered_category,
                reason=f"Text matched restricted keywords: {', '.join(set(flagged_terms))}",
                flagged_terms=list(set(flagged_terms))
            )

        return RuleEngineResult(triggered=False)
