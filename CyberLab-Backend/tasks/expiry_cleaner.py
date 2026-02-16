import time
from datetime import datetime
from sqlalchemy.orm import Session

from db.session import SessionLocal
from db.crud.lab import get_expired_labs, delete_lab
from orchestrator.docker_manager import stop_container
from orchestrator.nginx_manager import delete_nginx_config, reload_nginx


def expiry_worker():
    while True:
        try:
            db: Session = SessionLocal()
            expired_labs = get_expired_labs(db)

            for lab in expired_labs:
                print(f"[EXPIRY] Auto-closing lab: {lab.id}")

                stop_container(lab.container_name)

                delete_nginx_config(lab.id)
                reload_nginx()

                delete_lab(db, lab.id)

            db.close()

        except Exception as e:
            print("[EXPIRY ERROR]", e)

        time.sleep(10)
