from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from datetime import datetime
from db.base import Base

class SolvedFlag(Base):
    __tablename__ = "solved_flags"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(String, ForeignKey("users.user_id"), nullable=False)
    flag_id = Column(Integer, ForeignKey("lab_flags.id"), nullable=False)

    points_awarded = Column(Integer, nullable=False, default=0)

    solved_at = Column(DateTime, nullable=False, default=datetime.utcnow)

    user = relationship("User", backref="solved_flags")
    flag = relationship("LabFlag", backref="solved_by")
