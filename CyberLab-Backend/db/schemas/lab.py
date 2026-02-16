from pydantic import BaseModel
from datetime import datetime

class LabCreate(BaseModel):
    template_name: str

class LabResponse(BaseModel):
    id: str
    template_name: str
    subdomain: str
    status: str
    created_at: datetime
    expires_at: datetime

    class Config:
        orm_mode = True
