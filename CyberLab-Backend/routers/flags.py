from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from datetime import datetime

from db.session import get_db
from db.models.lab_flag import LabFlag
from db.models.solved_flag import SolvedFlag
from db.models.user import User

from core.firebase_auth import verify_firebase_token
from db.crud.ranking import get_rank_for_score

router = APIRouter(prefix="/flags", tags=["Flags"])

class FlagSubmitSchema(BaseModel):
    template_name: str
    flag: str

@router.post("/submit")
def submit_flag(
    data: FlagSubmitSchema,
    db: Session = Depends(get_db),
    user=Depends(verify_firebase_token)
):

    if not user.get("email_verified", False):
        raise HTTPException(403, "Email not verified")

    uid = user["uid"]

    flag = (
        db.query(LabFlag)
        .filter(LabFlag.template_name == data.template_name)
        .filter(LabFlag.flag == data.flag)
        .first()
    )

    if not flag:
        raise HTTPException(status_code=400, detail="Invalid flag")

    solved = (
        db.query(SolvedFlag)
        .filter(SolvedFlag.user_id == uid)
        .filter(SolvedFlag.flag_id == flag.id)
        .first()
    )

    if solved:
        return {"status": "already_solved"}

    db_user = db.query(User).filter(User.user_id == uid).first()

    if not db_user:
        username = user.get("name") or uid[:6]
        avatar = user.get("picture")

        db_user = User(
            user_id=uid,
            username=username,
            avatar_url=avatar,
            score=0,
            rank="Newcomer"
        )
        db.add(db_user)
        db.commit()
        db.refresh(db_user)

    solved_entry = SolvedFlag(
        user_id=uid,
        flag_id=flag.id,
        points_awarded=flag.points,
        solved_at=datetime.utcnow()
    )
    db.add(solved_entry)

    db_user.score += flag.points
    db_user.rank = get_rank_for_score(db, db_user.score)

    db.commit()

    return {
        "status": "success",
        "points": flag.points,
        "new_score": db_user.score,
        "new_rank": db_user.rank
    }
