from sqlalchemy import Column, Integer, String, Text, Boolean, TIMESTAMP, ForeignKey
from db.session import Base

class LabFlag(Base):
    __tablename__ = "lab_flags"

    id = Column(Integer, primary_key=True)
    template_name = Column(String, ForeignKey("templates.name"))
    flag = Column(Text, nullable=False)
    label = Column(String)
    points = Column(Integer, default=50)
    is_required = Column(Boolean, default=True)
    created_at = Column(TIMESTAMP)
