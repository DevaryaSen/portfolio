"""Achievements business operations."""
from pymongo.asynchronous.database import AsyncDatabase
from app.schemas import AchievementCreate, AchievementUpdate, AchievementOut
from app.services.crud import list_items, get_item, create_item, update_item, delete_item

COLLECTION = "achievements"
async def list_achievements(db: AsyncDatabase) -> list[AchievementOut]:
    return await list_items(db, COLLECTION, AchievementOut)
async def get_achievement(db: AsyncDatabase, achievement_id: str) -> AchievementOut:
    return await get_item(db, COLLECTION, achievement_id, AchievementOut)
async def create_achievement(db: AsyncDatabase, payload: AchievementCreate) -> AchievementOut:
    return await create_item(db, COLLECTION, payload, AchievementOut)
async def update_achievement(db: AsyncDatabase, achievement_id: str, payload: AchievementUpdate) -> AchievementOut:
    return await update_item(db, COLLECTION, achievement_id, payload, AchievementOut)
async def delete_achievement(db: AsyncDatabase, achievement_id: str) -> None:
    await delete_item(db, COLLECTION, achievement_id)
