# tasks/expire_labs.py

from db.session import SessionLocal
from db.crud.lab import get_expired_labs, delete_lab
from orchestrator.lab_orchestrator import stop_lab

def cleanup_expired_labs():
    db = SessionLocal()

    expired_labs = get_expired_labs(db)

    for lab in expired_labs:
        print(f"[CLEANUP] Expired lab → {lab.id}")

        try:
            stop_lab(lab.id, db)

            delete_lab(db, lab.id)

        except Exception as e:
            print("[CLEANUP ERROR]", lab.id, e)

    db.close()


if __name__ == "__main__":
    cleanup_expired_labs()
