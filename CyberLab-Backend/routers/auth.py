# routers/auth.py
from fastapi import APIRouter, Depends, Header, HTTPException
from sqlalchemy.orm import Session
from core.firebase_auth import verify_firebase_token
from db.session import get_db
from db.models.user import User
from core.security import verify_turnstile 
import random
import string

router = APIRouter(prefix="/auth", tags=["Auth"])

# Rastgele username üretir.

def generate_username(email: str) -> str:
    base = email.split("@")[0]
    suffix = ''.join(random.choices(string.digits, k=4))
    return f"{base}_{suffix}"

@router.get("/me")
async def get_me(
    x_cf_token: str | None = Header(None),
    user=Depends(verify_firebase_token),
    db: Session = Depends(get_db),
):
    uid = user["uid"]
    email = user.get("email", "")
    email_verified = user.get("email_verified", False)

    db_user = db.query(User).filter(User.user_id == uid).first()

    if not db_user:
        await verify_turnstile(x_cf_token)

        username = generate_username(email)

        # Username benzersiz olana kadar dene
        while db.query(User).filter(User.username == username).first():
            username = generate_username(email)

        db_user = User(
            user_id=uid,
            email_verified=email_verified,
            username=username,
            score=0,
            rank="Newcomer",
        )
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        print(f"DEBUG: Yeni kullanıcı oluşturuldu ve Turnstile doğrulandı: {uid}")

    return {
        "user_id": db_user.user_id,
        "email_verified": db_user.email_verified,
        "username": db_user.username,
        "score": db_user.score,
        "rank": db_user.rank,
        "created_at": db_user.created_at,
    }
