"""Admin file upload route."""

from typing import Annotated

from fastapi import APIRouter, Depends, File, UploadFile, status

from app.core.auth import require_admin
from app.schemas import UploadOut
from app.services import upload_service

router = APIRouter(prefix="/uploads", tags=["uploads"])
Admin = Annotated[None, Depends(require_admin)]


@router.post("", response_model=UploadOut, status_code=status.HTTP_201_CREATED)
async def upload_file(
    _: Admin,
    file: Annotated[UploadFile, File(description="File to store in uploads/")],
) -> UploadOut:
    """Upload a file for use in portfolio content."""
    return await upload_service.save_upload(
        file.filename or "upload",
        await file.read(),
        file.content_type,
    )
