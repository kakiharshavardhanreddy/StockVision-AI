from functools import lru_cache

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "postgresql+psycopg2://stockvision:stockvision@localhost:5432/stockvision"
    frontend_origin: str = "http://localhost:3000"
    news_api_key: str | None = None
    jwt_secret: str = "change-me-in-production"
    access_token_expire_minutes: int = 60

    class Config:
        env_file = ".env"
        extra = "ignore"


@lru_cache
def get_settings() -> Settings:
    return Settings()
