from sqlalchemy import Column, String, Integer, DateTime
from datetime import datetime
from db.session import Base

class Lab(Base):
    __tablename__ = "labs"

    id = Column(String, primary_key=True)                 # lab_id (random hex)
    user_id = Column(String, index=True)                  # Firebase UID
    template_name = Column(String)                        # DVWA, JuiceShop, etc.
    subdomain = Column(String)                            # a1b2c3.labs.domain.com
    port = Column(Integer)                                # container ATANAN port
    container_name = Column(String)                       # docker container adı
    status = Column(String, default="running")            # running / stopped / expired
    created_at = Column(DateTime, default=datetime.utcnow)
    expires_at = Column(DateTime)                         # otomatik kapanma
    # last_restart = Column(DateTime)                     # restart timestamp
