"""Shared MongoDB CRUD operations for ordered public content."""
from datetime import datetime, timezone
from typing import Any, TypeVar
from bson import ObjectId
from pymongo import ReturnDocument
from pymongo.errors import DuplicateKeyError, PyMongoError
from pymongo.asynchronous.database import AsyncDatabase
from pydantic import BaseModel
from app.core.errors import ApiError

ModelT = TypeVar("ModelT", bound=BaseModel)

def now_utc() -> datetime:
    return datetime.now(timezone.utc)

def as_out(document: dict[str, Any], model: type[ModelT]) -> ModelT:
    data = dict(document)
    data["id"] = str(data.pop("_id"))
    return model.model_validate(data)

async def list_items(db: AsyncDatabase, collection: str, model: type[ModelT]) -> list[ModelT]:
    try:
        cursor = db[collection].find({"is_visible": True}).sort([("order", 1), ("created_at", -1)])
        return [as_out(row, model) async for row in cursor]
    except PyMongoError as exc:
        raise ApiError(503, "database_unavailable", "Database is unavailable") from exc

async def get_item(db: AsyncDatabase, collection: str, item_id: str, model: type[ModelT]) -> ModelT:
    if not ObjectId.is_valid(item_id):
        raise ApiError(404, "not_found", "Item was not found")
    try:
        row = await db[collection].find_one({"_id": ObjectId(item_id), "is_visible": True})
        if row is None:
            raise ApiError(404, "not_found", "Item was not found")
        return as_out(row, model)
    except PyMongoError as exc:
        raise ApiError(503, "database_unavailable", "Database is unavailable") from exc

async def create_item(db: AsyncDatabase, collection: str, payload: BaseModel, model: type[ModelT]) -> ModelT:
    timestamp = now_utc()
    data = payload.model_dump(mode="json")
    data.update(created_at=timestamp, updated_at=timestamp)
    try:
        result = await db[collection].insert_one(data)
        data["_id"] = result.inserted_id
        return as_out(data, model)
    except DuplicateKeyError as exc:
        raise ApiError(409, "duplicate", "A record with that unique value already exists") from exc
    except PyMongoError as exc:
        raise ApiError(503, "database_unavailable", "Database is unavailable") from exc

async def update_item(db: AsyncDatabase, collection: str, item_id: str, payload: BaseModel, model: type[ModelT]) -> ModelT:
    if not ObjectId.is_valid(item_id):
        raise ApiError(404, "not_found", "Item was not found")
    patch = payload.model_dump(mode="json", exclude_unset=True)
    patch["updated_at"] = now_utc()
    try:
        row = await db[collection].find_one_and_update(
            {"_id": ObjectId(item_id)}, {"$set": patch}, return_document=ReturnDocument.AFTER
        )
        if row is None:
            raise ApiError(404, "not_found", "Item was not found")
        return as_out(row, model)
    except DuplicateKeyError as exc:
        raise ApiError(409, "duplicate", "A record with that unique value already exists") from exc
    except PyMongoError as exc:
        raise ApiError(503, "database_unavailable", "Database is unavailable") from exc

async def delete_item(db: AsyncDatabase, collection: str, item_id: str) -> None:
    if not ObjectId.is_valid(item_id):
        raise ApiError(404, "not_found", "Item was not found")
    try:
        result = await db[collection].delete_one({"_id": ObjectId(item_id)})
        if not result.deleted_count:
            raise ApiError(404, "not_found", "Item was not found")
    except PyMongoError as exc:
        raise ApiError(503, "database_unavailable", "Database is unavailable") from exc
