from fastapi import FastAPI
from routers.auth import router as auth_router
from routers.templates import router as templates_router
from routers.labs import router as labs_router
from routers.flags import router as flags_router
from routers.user import router as user_router
from fastapi.middleware.cors import CORSMiddleware
from core.config import settings

app = FastAPI(
    title="CyberLab API",
    version="1.0.0"
)

allowed_origins = [
    settings.FRONTEND_DOMAIN,
    settings.FRONTEND_DASHBOARD
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["Authorization", "Content-Type","x-cf-token"],
)

@app.get("/")
def root():
    return {
        "message": "Cyberlab API is running"
    }

app.include_router(auth_router)
app.include_router(templates_router)
app.include_router(labs_router)
app.include_router(flags_router)
app.include_router(user_router)
