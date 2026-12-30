"""Build consistent CRUD routes for ordered content resources."""
from typing import Any
from fastapi import APIRouter, Depends, Response, status
from pymongo.asynchronous.database import AsyncDatabase
from app.core.auth import require_admin
from app.core.db import get_database
from app.schemas import InputModel
from app.services.crud import list_items, get_item, create_item, update_item, delete_item

def content_router(path: str, collection: str, create_model: type[InputModel], update_model: type[InputModel], out_model: type[Any]) -> APIRouter:
    router = APIRouter(prefix=f"/{path}", tags=[path])
    @router.get("", response_model=list[out_model])
    async def list_route(db: AsyncDatabase = Depends(get_database)):
        return await list_items(db, collection, out_model)
    @router.get("/{item_id}", response_model=out_model)
    async def get_route(item_id: str, db: AsyncDatabase = Depends(get_database)):
        return await get_item(db, collection, item_id, out_model)
    @router.post("", response_model=out_model, status_code=status.HTTP_201_CREATED, dependencies=[Depends(require_admin)])
    async def create_route(payload: create_model, db: AsyncDatabase = Depends(get_database)):
        return await create_item(db, collection, payload, out_model)
    @router.patch("/{item_id}", response_model=out_model, dependencies=[Depends(require_admin)])
    async def update_route(item_id: str, payload: update_model, db: AsyncDatabase = Depends(get_database)):
        return await update_item(db, collection, item_id, payload, out_model)
    @router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT, dependencies=[Depends(require_admin)])
    async def delete_route(item_id: str, db: AsyncDatabase = Depends(get_database)):
        await delete_item(db, collection, item_id)
        return Response(status_code=status.HTTP_204_NO_CONTENT)
    return router
