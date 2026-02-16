from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel

from db.session import get_db
from db.models.user import User
from core.firebase_auth import verify_firebase_token
from db.crud.ranking import get_rank_for_score
from utils.username import validate_username

router = APIRouter(prefix="/user", tags=["User"])

# NOTE:
# avatar feature temporarily disabled
# will be re-enabled with Cloudflare R2 upload flow

# ------------------------------------------------------
# Schemas
# ------------------------------------------------------
class UserUpdateRequest(BaseModel):
    username: str | None = None
    # avatar_url: str | None = None

class UsernameSetRequest(BaseModel):
    username: str


@router.post("/register")
def register_user(
    data: UsernameSetRequest,
    user=Depends(verify_firebase_token),
    db: Session = Depends(get_db),
):
    uid = user["uid"]

    if not user.get("email_verified", False):
        raise HTTPException(
            status_code=403,
            detail="Email not verified"
        )

    db_user = db.query(User).filter(User.user_id == uid).first()
    if not db_user:
        raise HTTPException(
            status_code=500,
            detail="Auth user not initialized"
        )

    if db_user.username:
        raise HTTPException(
            status_code=409,
            detail="Username already set"
        )

    username = validate_username(data.username)

    exists = (
        db.query(User)
        .filter(User.username == username)
        .first()
    )

    if exists:
        raise HTTPException(
            status_code=409,
            detail="Username already taken"
        )

    db_user.username = username

    if not db_user.email_verified:
        db_user.email_verified = True

    db.commit()
    db.refresh(db_user)

    return {
        "message": "Username set successfully",
        "username": db_user.username,
    }

@router.get("/me")
def get_me(user=Depends(verify_firebase_token), db: Session = Depends(get_db)):
    uid = user["uid"]
    email_verified = user.get("email_verified", False)

    db_user = db.query(User).filter(User.user_id == uid).first()
    if not db_user:
        raise HTTPException(404, "User not found")

    if email_verified and not db_user.email_verified:
        db_user.email_verified = True
        db.commit()

    new_rank = get_rank_for_score(db, db_user.score)
    if db_user.rank != new_rank:
        db_user.rank = new_rank
        db.commit()

    return {
        "user_id": db_user.user_id,
        "username": db_user.username,
        "score": db_user.score,
        "rank": db_user.rank,
    }



@router.patch("/update")
def update_user(
    data: UserUpdateRequest,
    user=Depends(verify_firebase_token),
    db: Session = Depends(get_db),
):
    uid = user["uid"]

    db_user = db.query(User).filter(User.user_id == uid).first()
    if not db_user:
        raise HTTPException(404, "User not found")

    if data.username:
        new_username = validate_username(data.username)

        exists = (
            db.query(User)
            .filter(User.username == new_username)
            .filter(User.user_id != uid)
            .first()
        )

        if exists:
            raise HTTPException(409, "This username is already taken")

        db_user.username = new_username

    # if data.avatar_url is not None:
    #    db_user.avatar_url = data.avatar_url

    db.commit()
    db.refresh(db_user)

    return {
        "message": "Profile updated",
        "username": db_user.username,
      # "avatar_url": db_user.avatar_url,
    }


@router.get("/leaderboard")
def leaderboard(db: Session = Depends(get_db)):
    users = (
        db.query(User)
        .order_by(User.score.desc())
        .limit(50)
        .all()
    )

    return [
        {
            "user_id": u.user_id,
            "username": u.username,
            "score": u.score,
            "rank": u.rank,
          # "avatar_url": u.avatar_url,
        }
        for u in users
    ]

@router.get("/search")
def search_users(
    q: str,
    user=Depends(verify_firebase_token),
    db: Session = Depends(get_db),
):
    q = q.strip()
    if len(q) < 4:
        raise HTTPException(400, "At least 4 characters required")

    users = (
        db.query(User)
        .filter(User.username.ilike(f"%{q}%"))
        .order_by(User.username.asc())
        .limit(20)
        .all()
    )

    return [
        {
            "username": u.username,
         #  "avatar_url": u.avatar_url,
            "rank": u.rank,
        }
        for u in users
    ]

@router.get("/username-available")
def username_available(username: str, db: Session = Depends(get_db)):
    username = validate_username(username)

    exists = db.query(User).filter(User.username == username).first()
    if exists:
        return {"available": False, "reason": "Username already taken"}

    return {"available": True}
