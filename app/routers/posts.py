from app.routers.content_factory import content_router
from app.schemas import PostCreate, PostUpdate, PostOut

router = content_router("posts", "posts", PostCreate, PostUpdate, PostOut)
