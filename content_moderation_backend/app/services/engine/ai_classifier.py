import json
import google.generativeai as genai
from app.core.config import settings
from app.models.moderation import ModerationCategory
from app.services.engine.schemas import AIClassifierResult

# Configure Gemini with the API key from settings
genai.configure(api_key=settings.GEMINI_API_KEY)

class AIClassifier:
    def __init__(self):
        # Using gemini-2.5-flash to ensure model is found
        self.model = genai.GenerativeModel('gemini-2.5-flash')
        
        self.system_prompt = """
        You are a highly precise AI Content Moderation Engine.
        Analyze the following text and classify it into EXACTLY ONE of these categories:
        SAFE, VIOLENCE, HATE, HARASSMENT, ADULT, SELF_HARM, CYBER_ABUSE, SPAM, OTHER.
        
        You must return a raw JSON object (without markdown code blocks) with the following structure:
        {
            "category": "THE_CATEGORY",
            "confidence": 0.95,
            "reason": "A 1-2 sentence explanation of why this category was chosen."
        }
        
        - If the text has no safety violations, classify as SAFE.
        - `confidence` must be a float between 0.0 and 1.0.
        - Do not include anything else in your response except the JSON object.
        """

    def analyze(self, text: str) -> AIClassifierResult:
        try:
            prompt = f"{self.system_prompt}\n\nTEXT TO ANALYZE:\n{text}"
            
            # Requesting JSON response format (supported in gemini-1.5 models)
            response = self.model.generate_content(
                prompt,
                generation_config=genai.types.GenerationConfig(
                    response_mime_type="application/json",
                    temperature=0.1 # Low temperature for more deterministic classification
                )
            )
            
            result_json = json.loads(response.text)
            
            category_str = result_json.get("category", "OTHER")
            
            # Ensure category matches enum
            try:
                category = ModerationCategory(category_str.upper())
            except ValueError:
                category = ModerationCategory.OTHER

            return AIClassifierResult(
                category=category,
                confidence=float(result_json.get("confidence", 0.0)),
                reason=result_json.get("reason", "No reason provided.")
            )

        except Exception as e:
            # Fallback in case of API failure, quota issues, or parsing errors
            print(f"AI Classification Error: {str(e)}")
            return AIClassifierResult(
                category=ModerationCategory.SAFE,
                confidence=1.0,
                reason=f"Failed to analyze due to internal API error. Fallback to SAFE. Error details: {str(e)}"
            )
