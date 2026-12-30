"""MongoDB dependency access."""

from fastapi import Request
from pymongo import AsyncMongoClient
from pymongo.asynchronous.database import AsyncDatabase


def get_database(request: Request) -> AsyncDatabase:
    """Return the database created during application startup."""
    return request.app.state.database


def get_mongo_client(request: Request) -> AsyncMongoClient:
    """Return the application-owned MongoDB client."""
    return request.app.state.mongo_client
