from pydantic import BaseModel

class TemplateBase(BaseModel):
    name: str
    docker_image: str
    description: str | None = None
    default_timeout: int
    category: str
    internal_port: int

    class Config:
        from_attributes = True

class TemplateCreate(TemplateBase):
    pass

class TemplateResponse(TemplateBase):
    pass
