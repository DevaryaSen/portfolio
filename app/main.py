"""FastAPI application entry point."""

from contextlib import asynccontextmanager
import os
from typing import Annotated, AsyncIterator

import certifi
from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import ValidationError
from pymongo import AsyncMongoClient
from pymongo.errors import PyMongoError
from pymongo.asynchronous.database import AsyncDatabase

from app.core.config import get_settings
from app.core.db import get_database
from app.core.errors import ApiError, install_exception_handlers
from app.routers import achievements, certs, experience, portfolio, projects, uploads


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    """Create one MongoDB client at startup and close it at shutdown."""
    try:
        settings = get_settings()
    except ValidationError as exc:
        missing = ", ".join(
            str(error["loc"][0]) for error in exc.errors() if error["type"] == "missing"
        )
        raise RuntimeError(f"Required application settings are missing: {missing}") from exc

    client = AsyncMongoClient(settings.mongo_url, tlsCAFile=certifi.where())
    app.state.mongo_client = client
    app.state.database = client[settings.db_name]
    try:
        yield
    finally:
        await client.close()


docs_enabled = os.getenv("ENVIRONMENT", "development").lower() != "production"

app = FastAPI(
    title="Portfolio API",
    version="0.1.0",
    description="Content API for a vanilla HTML/CSS/JS portfolio.",
    lifespan=lifespan,
    docs_url="/docs" if docs_enabled else None,
    redoc_url="/redoc" if docs_enabled else None,
    openapi_url="/openapi.json" if docs_enabled else None,
)
install_exception_handlers(app)

try:
    _origins = get_settings().allowed_origins
except ValidationError:
    _origins = []

if _origins:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=_origins,
        allow_credentials=True,
        allow_methods=["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
        allow_headers=["Authorization", "Content-Type", "Accept"],
    )

app.include_router(projects.router)
app.include_router(certs.router)
app.include_router(experience.router)
app.include_router(achievements.router)
app.include_router(uploads.router)
app.include_router(portfolio.router)


@app.get("/health", tags=["health"])
async def health(
    database: Annotated[AsyncDatabase, Depends(get_database)],
) -> dict[str, str]:
    """Check API and MongoDB connectivity."""
    try:
        await database.command("ping")
    except PyMongoError as exc:
        print("HEALTH DB ERROR:", repr(exc), flush=True)
        raise ApiError(503, "database_unavailable", "Database is unavailable") from exc
    return {"status": "ok", "database": "ok"}