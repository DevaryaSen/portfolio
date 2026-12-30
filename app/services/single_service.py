"""Read and patch singleton CMS documents."""
from datetime import datetime, timezone
from typing import Any, TypeVar
from pydantic import BaseModel
from pymongo.asynchronous.database import AsyncDatabase
from app.core.errors import ApiError
from app.services.crud import as_out

T = TypeVar("T", bound=BaseModel)
async def read_single(db: AsyncDatabase, collection: str, model: type[T]) -> T:
    row = await db[collection].find_one({"key": "main"})
    if row is None:
        raise ApiError(404, "not_found", f"{collection} has not been initialized")
    return as_out(row, model)

async def patch_single(db: AsyncDatabase, collection: str, payload: BaseModel, model: type[T]) -> T:
    patch = payload.model_dump(mode="json", exclude_unset=True)
    patch["updated_at"] = datetime.now(timezone.utc)
    row = await db[collection].find_one_and_update({"key":"main"}, {"$set":patch}, return_document=True)
    if row is None:
        raise ApiError(404, "not_found", f"{collection} has not been initialized")
    return as_out(row, model)
