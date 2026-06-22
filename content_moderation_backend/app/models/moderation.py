import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, ForeignKey, Enum, Float, JSON, Uuid
from sqlalchemy.orm import relationship
from app.models.base import Base
import enum

class ModerationCategory(str, enum.Enum):
    SAFE = "SAFE"
    VIOLENCE = "VIOLENCE"
    HATE = "HATE"
    HARASSMENT = "HARASSMENT"
    ADULT = "ADULT"
    SELF_HARM = "SELF_HARM"
    CYBER_ABUSE = "CYBER_ABUSE"
    SPAM = "SPAM"
    OTHER = "OTHER"

class ModerationStatus(str, enum.Enum):
    APPROVED = "APPROVED"
    REVIEW = "REVIEW"
    BLOCKED = "BLOCKED"

class User(Base):
    __tablename__ = "users"

    id = Column(Uuid(as_uuid=True), primary_key=True, default=uuid.uuid4)
    username = Column(String(255), unique=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    role = Column(String(50), default='user')
    created_at = Column(DateTime, default=datetime.utcnow)

    prompts = relationship("Prompt", back_populates="user")

class Prompt(Base):
    __tablename__ = "prompts"

    id = Column(Uuid(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id = Column(Uuid(as_uuid=True), ForeignKey("users.id"))
    content = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="prompts")
    moderation_result = relationship("ModerationResult", back_populates="prompt", uselist=False)

class ModerationResult(Base):
    __tablename__ = "moderation_results"

    id = Column(Uuid(as_uuid=True), primary_key=True, default=uuid.uuid4)
    prompt_id = Column(Uuid(as_uuid=True), ForeignKey("prompts.id", ondelete="CASCADE"), nullable=False)
    category = Column(Enum(ModerationCategory), nullable=False)
    status = Column(Enum(ModerationStatus), nullable=False)
    confidence_score = Column(Float, nullable=False)
    model_version = Column(String(50))
    flagged_terms = Column(JSON)
    reason = Column(String)
    processed_at = Column(DateTime, default=datetime.utcnow)

    prompt = relationship("Prompt", back_populates="moderation_result")
