from sqlalchemy import Column, String, Integer
from db.session import Base

class Template(Base):
    __tablename__ = "templates"

    name = Column(String, primary_key=True)
    docker_image = Column(String, nullable=False)
    description = Column(String)
    default_timeout = Column(Integer, nullable=False)
    category = Column(String)
    internal_port = Column(Integer, nullable=False, default=80)
