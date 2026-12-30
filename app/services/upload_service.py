"""File upload service stub."""

from app.schemas import UploadOut


async def save_upload(
    filename: str, content: bytes, content_type: str | None = None
) -> UploadOut:
    """Persist uploaded file bytes and return public file metadata."""
    # TODO: safely name and save the file under the configured uploads directory.
    raise NotImplementedError
