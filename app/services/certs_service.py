"""Certs business operations."""
from pymongo.asynchronous.database import AsyncDatabase
from app.schemas import CertCreate, CertUpdate, CertOut
from app.services.crud import list_items, get_item, create_item, update_item, delete_item

COLLECTION = "certs"
async def list_certs(db: AsyncDatabase) -> list[CertOut]:
    return await list_items(db, COLLECTION, CertOut)
async def get_cert(db: AsyncDatabase, cert_id: str) -> CertOut:
    return await get_item(db, COLLECTION, cert_id, CertOut)
async def create_cert(db: AsyncDatabase, payload: CertCreate) -> CertOut:
    return await create_item(db, COLLECTION, payload, CertOut)
async def update_cert(db: AsyncDatabase, cert_id: str, payload: CertUpdate) -> CertOut:
    return await update_item(db, COLLECTION, cert_id, payload, CertOut)
async def delete_cert(db: AsyncDatabase, cert_id: str) -> None:
    await delete_item(db, COLLECTION, cert_id)
