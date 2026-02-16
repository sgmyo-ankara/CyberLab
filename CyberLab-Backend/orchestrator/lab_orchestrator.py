import uuid
from datetime import datetime, timedelta

from orchestrator.docker_manager import (
    start_container,
    stop_container
)
from orchestrator.nginx_manager import (
    create_nginx_config,
    delete_nginx_config,
    reload_nginx
)

from db.crud.lab import create_lab, delete_lab, get_lab
from db.crud.template import get_template

DOMAIN = "labs.pentestmap.io"


# ------------------------------------------------------
# START LAB (Ephemeral)
# ------------------------------------------------------
def start_lab(user_id: str, template_name: str, db):
    template = get_template(db, template_name)
    if not template:
        raise Exception("Template bulunamadı!")

    lab_id = "cl-" + uuid.uuid4().hex[:12]

    internal_port = template.internal_port

    container_name, external_port = start_container(
        lab_id,
        template.docker_image,
        internal_port
    )

    create_nginx_config(lab_id, external_port, DOMAIN)
    reload_nginx()

    expires = datetime.utcnow() + timedelta(minutes=template.default_timeout)

    lab_data = {
        "id": lab_id,
        "user_id": user_id,
        "template_name": template_name,
        "subdomain": f"{lab_id}.{DOMAIN}",
        "port": external_port,
        "container_name": container_name,
        "status": "running",
        "created_at": datetime.utcnow(),
        "expires_at": expires,
        "last_restart": None
    }

    return create_lab(db, lab_data)


# ------------------------------------------------------
# STOP LAB (Destroy fully)
# ------------------------------------------------------
def stop_lab(lab_id: str, db):
    lab = get_lab(db, lab_id)
    if not lab:
        return None

    stop_container(lab.container_name)

    delete_nginx_config(lab.id)
    reload_nginx()

    delete_lab(db, lab_id)

    return True
