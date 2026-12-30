from app.routers.content_factory import content_router
from app.schemas import ProjectCreate, ProjectUpdate, ProjectOut
router = content_router("projects", "projects", ProjectCreate, ProjectUpdate, ProjectOut)
