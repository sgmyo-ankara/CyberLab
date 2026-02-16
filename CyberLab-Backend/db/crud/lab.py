from datetime import datetime
from db.models.lab import Lab


# ----------------------------------------------------------
# CREATE LAB
# ----------------------------------------------------------
def create_lab(db, data: dict):
    lab = Lab(**data)
    db.add(lab)
    db.commit()
    db.refresh(lab)
    return lab


# ----------------------------------------------------------
# GET SINGLE LAB
# ----------------------------------------------------------
def get_lab(db, lab_id: str):
    return db.query(Lab).filter(Lab.id == lab_id).first()


# ----------------------------------------------------------
# LIST ONLY ACTIVE (RUNNING) LABS FOR USER
# ----------------------------------------------------------
def get_user_labs(db, user_id: str):
    return (
        db.query(Lab)
        .filter(
            Lab.user_id == user_id,
            Lab.status == "running"
        )
        .all()
    )


# ----------------------------------------------------------
# UPDATE SPECIFIC FIELDS
# ----------------------------------------------------------
def update_lab(db, lab_id: str, updates: dict):
    lab = get_lab(db, lab_id)
    if not lab:
        return None

    for key, value in updates.items():
        setattr(lab, key, value)

    db.commit()
    db.refresh(lab)
    return lab


# ----------------------------------------------------------
# DELETE LAB COMPLETELY (FOR EPHEMERAL URLS)
# ----------------------------------------------------------
def delete_lab(db, lab_id: str):
    lab = get_lab(db, lab_id)
    if not lab:
        return False

    db.delete(lab)
    db.commit()
    return True

# ----------------------------------------------------------
# EXPIRED LABS
# ----------------------------------------------------------

def get_expired_labs(db):
    now = datetime.utcnow()
    return db.query(Lab).filter(
        Lab.expires_at <= now,
        Lab.status == "running"
    ).all()
