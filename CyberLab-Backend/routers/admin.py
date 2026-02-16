from fastapi import APIRouter, Depends
from db.session import get_db
from db.crud.lab import get_user_labs
from core.admin_guard import require_admin
from orchestrator.docker_manager import container_exists
import subprocess

router = APIRouter(prefix="/admin", tags=["Admin"])

# 1. Tüm labları listele
@router.get("/labs")
def admin_list_labs(user=Depends(require_admin), db=Depends(get_db)):
    result = db.execute("SELECT * FROM labs").fetchall()
    return [dict(row) for row in result]


# 2. Docker ps listesi
@router.get("/docker")
def admin_docker_ps(user=Depends(require_admin)):
    output = subprocess.check_output(["docker", "ps", "--format", "{{.Names}}"]).decode().splitlines()
    return {"running_containers": output}


# 3. Force stop
@router.post("/lab/kill/{lab_id}")
def admin_kill_lab(lab_id: str, user=Depends(require_admin), db=Depends(get_db)):
    from orchestrator.lab_orchestrator import stop_lab

    stop_lab(lab_id, db)

    return {"status": "force-stopped", "lab_id": lab_id}

@router.get("/stats")
def admin_stats(user=Depends(require_admin), db=Depends(get_db)):
    total_users = db.execute("SELECT COUNT(*) FROM users").fetchone()[0]
    total_labs = db.execute("SELECT COUNT(*) FROM labs").fetchone()[0]
    active_labs = db.execute("SELECT COUNT(*) FROM labs WHERE status='running'").fetchone()[0]

    return {
        "total_users": total_users,
        "total_labs": total_labs,
        "active_labs": active_labs
    }
