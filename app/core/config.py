"""Application settings loaded from environment variables and .env."""

from functools import lru_cache
import json

from pydantic import AliasChoices, Field, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    mongo_url: str = Field(validation_alias=AliasChoices("MONGO_URL", "MONGODB_URI"))
    db_name: str = Field(default="portfolio", validation_alias=AliasChoices("DB_NAME"))
    admin_api_key: str = Field(validation_alias=AliasChoices("ADMIN_API_KEY"))
    allowed_origins: list[str] = Field(
        default_factory=list,
        validation_alias=AliasChoices("ALLOWED_ORIGINS", "CORS_ORIGINS"),
    )

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
        populate_by_name=True,
    )

    @field_validator("allowed_origins", mode="before")
    @classmethod
    def parse_and_normalize_origins(cls, value: object) -> list[str]:
        items: list[str] = []
        if isinstance(value, str):
            raw = value.strip()
            if not raw:
                return []
            if raw.startswith("["):
                parsed = json.loads(raw)
                items = [str(item) for item in parsed] if isinstance(parsed, list) else [str(parsed)]
            else:
                items = raw.split(",")
        elif isinstance(value, list):
            items = [str(item) for item in value]
        return [origin.strip().rstrip("/") for origin in items if origin and origin.strip()]


@lru_cache
def get_settings() -> Settings:
    """Return the process-wide application settings."""
    return Settings()
