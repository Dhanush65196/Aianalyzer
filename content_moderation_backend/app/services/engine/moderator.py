from app.services.engine.rule_engine import RuleEngine
from app.services.engine.ai_classifier import AIClassifier
from app.services.engine.decision_engine import DecisionEngine
from app.services.engine.schemas import EngineOutput

class Moderator:
    def __init__(self):
        self.rule_engine = RuleEngine()
        self.ai_classifier = AIClassifier()
        self.decision_engine = DecisionEngine()

    def analyze(self, text: str) -> EngineOutput:
        """
        Executes the full moderation workflow:
        Input -> Rule Engine -> AI Classification -> Decision Engine -> Final Result
        """
        # Step 1: Rule Engine
        rule_result = self.rule_engine.analyze(text)

        # Step 2: AI Classification (Skip if strictly blocked by rules)
        ai_result = None
        if not rule_result.triggered:
            ai_result = self.ai_classifier.analyze(text)

        # Step 3: Decision Engine
        final_output = self.decision_engine.evaluate(rule_result, ai_result)

        return final_output
