from typing import Optional
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    groq_api_key: Optional[str] = None
    langsmith_api_key: Optional[str] = None
    langchain_project: str = "lexai-dev"
    langchain_tracing_v2: str = "true"
    database_url: str = "sqlite+aiosqlite:///./lexai.db"
    default_model: str = "llama-3.1-8b-instant"

    model_config = SettingsConfigDict(env_file=".env")

settings = Settings()