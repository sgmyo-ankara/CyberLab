from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime

from db.session import get_db
from db.crud.lab import get_lab, get_user_labs, delete_lab
from core.firebase_auth import verify_firebase_token 
from db.schemas.lab import LabCreate

from orchestrator.lab_orchestrator import start_lab, stop_lab

from db.models.lab_flag import LabFlag
from db.models.solved_flag import SolvedFlag
from db.models.lab import Lab

from core.rate_limit import rate_limit
from core.lab_limit import check_active_lab_limit

router = APIRouter(prefix="/labs", tags=["Labs"])


def enforce_email_verified(user):
    if not user.get("email_verified", False):
        raise HTTPException(status_code=403, detail="Email not verified")

@router.get("/")
def list_labs(user=Depends(verify_firebase_token), db: Session = Depends(get_db)):
    enforce_email_verified(user)
    
    uid = user["uid"]
    labs = get_user_labs(db, uid)

    response = []
    for lab in labs:
        flags = db.query(LabFlag).filter(LabFlag.template_name == lab.template_name).all()
        flag_ids = [f.id for f in flags]

        solved = False
        if flag_ids:
            solved = db.query(SolvedFlag).filter(
                SolvedFlag.user_id == uid,
                SolvedFlag.flag_id.in_(flag_ids)
            ).first() is not None

        remaining = int((lab.expires_at - datetime.utcnow()).total_seconds())
        remaining = max(remaining, 0)

        response.append({
            "id": lab.id,
            "template_name": lab.template_name,
            "status": lab.status,
            "subdomain": lab.subdomain,
            "created_at": lab.created_at,
            "expires_at": lab.expires_at,
            "remaining_seconds": remaining,
            "is_solved": solved
        })

    return response


@router.get("/{template_name}")
def lab_detail(
    template_name: str,
    user=Depends(verify_firebase_token),
    db: Session = Depends(get_db)
):
    enforce_email_verified(user)
    uid = user["uid"]

    lab = db.query(Lab).filter(
        Lab.user_id == uid,
        Lab.template_name == template_name,
        Lab.status == "running"
    ).first()

    if not lab:
        return {"active": False, "template_name": template_name}

    flags = db.query(LabFlag).filter(LabFlag.template_name == template_name).all()
    flag_ids = [f.id for f in flags]
    
    solved = False
    if flag_ids:
        solved = db.query(SolvedFlag).filter(
            SolvedFlag.user_id == uid,
            SolvedFlag.flag_id.in_(flag_ids)
        ).first() is not None

    remaining = int((lab.expires_at - datetime.utcnow()).total_seconds())
    remaining = max(remaining, 0)

    return {
        "active": True,
        "lab_id": lab.id,
        "template_name": lab.template_name,
        "subdomain": lab.subdomain,
        "expires_at": lab.expires_at,
        "remaining_seconds": remaining,
        "is_solved": solved,
    }


@router.post("/start")
def start_lab_route(data: LabCreate, user=Depends(verify_firebase_token), db: Session = Depends(get_db)):
    enforce_email_verified(user)
    uid = user["uid"]

    if not rate_limit(f"start:{uid}", limit=3, per_seconds=60):
        raise HTTPException(429, "Çok hızlı lab oluşturuyorsun. 1 dakikada en fazla 1 lab açabilirsin.")

    if not check_active_lab_limit(db, uid):
        raise HTTPException(403, "Aynı anda yalnızca 1 lab çalıştırabilirsin.")

    lab = start_lab(uid, data.template_name, db)
    remaining = int((lab.expires_at - datetime.utcnow()).total_seconds())

    return {
        "lab_id": lab.id,
        "url": f"http://{lab.subdomain}",
        "expires_at": lab.expires_at,
        "remaining_seconds": remaining,
        "template_name": lab.template_name,
    }


@router.post("/stop/{lab_id}")
def stop_lab_route(lab_id: str, user=Depends(verify_firebase_token), db: Session = Depends(get_db)):
    enforce_email_verified(user)
    uid = user["uid"]

    lab = get_lab(db, lab_id)
    if not lab:
        raise HTTPException(404, "Lab bulunamadı")

    if lab.user_id != uid:
        raise HTTPException(403, "Bu lab sana ait değil")

    stop_lab(lab_id, db)
    delete_lab(db, lab_id)

    return {"lab_id": lab_id, "status": "deleted"}
