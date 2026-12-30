"""Projects business operations."""
from pymongo.asynchronous.database import AsyncDatabase
from app.schemas import ProjectCreate, ProjectUpdate, ProjectOut
from app.services.crud import list_items, get_item, create_item, update_item, delete_item

COLLECTION = "projects"
async def list_projects(db: AsyncDatabase) -> list[ProjectOut]:
    return await list_items(db, COLLECTION, ProjectOut)
async def get_project(db: AsyncDatabase, project_id: str) -> ProjectOut:
    return await get_item(db, COLLECTION, project_id, ProjectOut)
async def create_project(db: AsyncDatabase, payload: ProjectCreate) -> ProjectOut:
    return await create_item(db, COLLECTION, payload, ProjectOut)
async def update_project(db: AsyncDatabase, project_id: str, payload: ProjectUpdate) -> ProjectOut:
    return await update_item(db, COLLECTION, project_id, payload, ProjectOut)
async def delete_project(db: AsyncDatabase, project_id: str) -> None:
    await delete_item(db, COLLECTION, project_id)
