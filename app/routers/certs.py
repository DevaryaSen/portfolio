from app.routers.content_factory import content_router
from app.schemas import CertCreate, CertUpdate, CertOut
router = content_router("certs", "certs", CertCreate, CertUpdate, CertOut)
