from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "AI Content Moderation Platform"
    API_V1_STR: str = "/api/v1"
    
    # Database
    POSTGRES_SERVER: str = "localhost"
    POSTGRES_USER: str = "postgres"
    POSTGRES_PASSWORD: str = "postgres"
    POSTGRES_DB: str = "content_moderation"
    POSTGRES_PORT: str = "5432"
    
    # AI Config
    GEMINI_API_KEY: str = "your-api-key-here"
    
    @property
    def DATABASE_URI(self) -> str:
        return "sqlite:///./content_moderation.db"

    model_config = SettingsConfigDict(env_file=".env", case_sensitive=True)

settings = Settings()
