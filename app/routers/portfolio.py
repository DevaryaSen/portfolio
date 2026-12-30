"""Aggregated public portfolio route."""

from fastapi import APIRouter

from app.schemas import PortfolioOut
from app.services import app_service

router = APIRouter(prefix="/portfolio", tags=["portfolio"])


@router.get("", response_model=PortfolioOut)
async def get_portfolio() -> PortfolioOut:
    """Return the public portfolio payload."""
    return await app_service.get_portfolio()
