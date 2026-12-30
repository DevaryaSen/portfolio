from app.routers.content_factory import content_router
from app.schemas import ExperienceCreate, ExperienceUpdate, ExperienceOut
router = content_router("experience", "experience", ExperienceCreate, ExperienceUpdate, ExperienceOut)
