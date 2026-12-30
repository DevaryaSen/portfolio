"""Experience business operations."""
from pymongo.asynchronous.database import AsyncDatabase
from app.schemas import ExperienceCreate, ExperienceUpdate, ExperienceOut
from app.services.crud import list_items, get_item, create_item, update_item, delete_item

COLLECTION = "experience"
async def list_experience(db: AsyncDatabase) -> list[ExperienceOut]:
    return await list_items(db, COLLECTION, ExperienceOut)
async def get_experience(db: AsyncDatabase, experience_id: str) -> ExperienceOut:
    return await get_item(db, COLLECTION, experience_id, ExperienceOut)
async def create_experience(db: AsyncDatabase, payload: ExperienceCreate) -> ExperienceOut:
    return await create_item(db, COLLECTION, payload, ExperienceOut)
async def update_experience(db: AsyncDatabase, experience_id: str, payload: ExperienceUpdate) -> ExperienceOut:
    return await update_item(db, COLLECTION, experience_id, payload, ExperienceOut)
async def delete_experience(db: AsyncDatabase, experience_id: str) -> None:
    await delete_item(db, COLLECTION, experience_id)
