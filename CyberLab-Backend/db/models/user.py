from sqlalchemy import Column, String, Integer, DateTime, Boolean
from sqlalchemy.sql import func
from db.session import Base

class User(Base):
    __tablename__ = "users"

    user_id = Column(String, primary_key=True)   # Firebase UID
    username = Column(String, nullable=False, unique=True)
    email_verified = Column(Boolean, default=False)
    avatar_url = Column(String)
    score = Column(Integer, default=0)
    rank = Column(String, default="Newcomer")
    created_at = Column(DateTime(timezone=True), server_default=func.now())
