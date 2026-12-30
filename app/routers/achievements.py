from app.routers.content_factory import content_router
from app.schemas import AchievementCreate, AchievementUpdate, AchievementOut
router = content_router("achievements", "achievements", AchievementCreate, AchievementUpdate, AchievementOut)
