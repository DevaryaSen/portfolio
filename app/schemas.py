"""Validated request and response models for the portfolio CMS."""
from datetime import date, datetime
from typing import Annotated
from pydantic import BaseModel, ConfigDict, Field, HttpUrl, field_validator, model_validator

Short = Annotated[str, Field(min_length=1, max_length=200)]
Long = Annotated[str, Field(min_length=1, max_length=10000)]

class InputModel(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)
    @model_validator(mode="after")
    def reject_empty_patch(self):
        if self.__class__.__name__.endswith("Update") and not self.model_fields_set:
            raise ValueError("At least one field must be supplied")
        return self

class RecordOut(BaseModel):
    id: str
    created_at: datetime
    updated_at: datetime

class HeroCreate(InputModel):
    name: Short
    one_liner: Annotated[str, Field(min_length=1, max_length=500)]
class HeroUpdate(InputModel):
    name: Short | None = None
    one_liner: Annotated[str, Field(min_length=1, max_length=500)] | None = None
class HeroOut(RecordOut):
    name: str
    one_liner: str

class SocialLink(InputModel):
    label: Short
    url: HttpUrl
class AboutCreate(InputModel):
    details: Long
    stick_figure_text: Annotated[str, Field(min_length=1, max_length=2000)]
    email: Annotated[str, Field(min_length=3, max_length=254)]
    social_links: list[SocialLink] = Field(max_length=20)
    resume_url: HttpUrl | None = None
class AboutUpdate(InputModel):
    details: Long | None = None
    stick_figure_text: Annotated[str, Field(min_length=1, max_length=2000)] | None = None
    email: Annotated[str, Field(min_length=3, max_length=254)] | None = None
    social_links: list[SocialLink] | None = Field(default=None, max_length=20)
    resume_url: HttpUrl | None = None
class AboutOut(RecordOut, AboutCreate): pass

class ContentFields(InputModel):
    is_visible: bool = True
    order: int = Field(default=0, ge=0)
class ProjectCreate(ContentFields):
    title: Short
    description: Long
    tags: list[Short] = Field(default_factory=list, max_length=50)
    github_url: HttpUrl
    live_url: HttpUrl | None = None
    demo_video_url: HttpUrl | None = None
class ProjectUpdate(InputModel):
    title: Short | None = None
    description: Long | None = None
    tags: list[Short] | None = Field(default=None, max_length=50)
    github_url: HttpUrl | None = None
    live_url: HttpUrl | None = None
    demo_video_url: HttpUrl | None = None
    is_visible: bool | None = None
    order: int | None = Field(default=None, ge=0)
class ProjectOut(RecordOut, ContentFields):
    title: str
    description: str
    tags: list[str]
    github_url: HttpUrl
    live_url: HttpUrl | None = None
    demo_video_url: HttpUrl | None = None

class CertCreate(ContentFields):
    title: Short
    issuer: Short
    issued_on: date
    image_url: HttpUrl | None = None
    verify_url: HttpUrl | None = None
class CertUpdate(InputModel):
    title: Short | None = None
    issuer: Short | None = None
    issued_on: date | None = None
    image_url: HttpUrl | None = None
    verify_url: HttpUrl | None = None
    order: int | None = Field(default=None, ge=0)
    is_visible: bool | None = None
class CertOut(RecordOut, ContentFields):
    title: str
    issuer: str
    issued_on: date
    image_url: HttpUrl | None = None
    verify_url: HttpUrl | None = None

class ExperienceCreate(ContentFields):
    role: Short
    company: Short
    start_date: date
    end_date: date | None = None
    description: Long
class ExperienceUpdate(InputModel):
    role: Short | None = None
    company: Short | None = None
    start_date: date | None = None
    end_date: date | None = None
    description: Long | None = None
    is_visible: bool | None = None
    order: int | None = Field(default=None, ge=0)
class ExperienceOut(RecordOut, ContentFields):
    role: str
    company: str
    start_date: date
    end_date: date | None = None
    description: str

class AchievementCreate(ContentFields):
    title: Short
    details: Long
    achieved_on: date
class AchievementUpdate(InputModel):
    title: Short | None = None
    details: Long | None = None
    achieved_on: date | None = None
    is_visible: bool | None = None
    order: int | None = Field(default=None, ge=0)
class AchievementOut(RecordOut, ContentFields):
    title: str
    details: str
    achieved_on: date

class PostCreate(ContentFields):
    title: Short
    summary: Long
    medium_url: HttpUrl
    published_on: date
    @field_validator("medium_url")
    @classmethod
    def medium_domain(cls, value: HttpUrl) -> HttpUrl:
        if value.host != "medium.com" and not (value.host or "").endswith(".medium.com"):
            raise ValueError("medium_url must use a medium.com domain")
        return value
class PostUpdate(InputModel):
    title: Short | None = None
    summary: Long | None = None
    medium_url: HttpUrl | None = None
    published_on: date | None = None
    is_visible: bool | None = None
    order: int | None = Field(default=None, ge=0)
    @field_validator("medium_url")
    @classmethod
    def medium_domain(cls, value: HttpUrl | None) -> HttpUrl | None:
        if value and value.host != "medium.com" and not (value.host or "").endswith(".medium.com"):
            raise ValueError("medium_url must use a medium.com domain")
        return value
class PostOut(RecordOut, ContentFields):
    title: str
    summary: str
    medium_url: HttpUrl
    published_on: date

class PosterUpdate(InputModel):
    title: Short | None = None
    image_url: HttpUrl | None = None
    image_public_id: str | None = Field(default=None, max_length=300)
class PosterOut(BaseModel):
    slot: int = Field(ge=1, le=3)
    title: str
    image_url: HttpUrl | None = None
    image_public_id: str | None = None
class UploadOut(BaseModel):
    url: HttpUrl
    public_id: str
    resource_type: str
    bytes: int
class PortfolioOut(BaseModel):
    hero: HeroOut
    about: AboutOut
    projects: list[ProjectOut]
    certs: list[CertOut]
    experience: list[ExperienceOut]
    achievements: list[AchievementOut]
    posts: list[PostOut]
    posters: list[PosterOut]
