"""Application level service stubs."""

from app.schemas import PortfolioOut


async def get_portfolio() -> PortfolioOut:
    """Build the public portfolio response from visible content."""
    # TODO: aggregate visible projects, certifications, experience, and achievements.
    raise NotImplementedError
