from fastapi import APIRouter, Depends, HTTPException
from db.session import get_db
from db.crud.template import get_all_templates, create_template, delete_template
from db.schemas.template import TemplateCreate
from core.firebase_auth import verify_firebase_token

router = APIRouter(prefix="/templates", tags=["Templates"])


@router.get("/")
def list_templates(
    user=Depends(verify_firebase_token),
    db=Depends(get_db)
):
    if not user.get("email_verified", False):
        raise HTTPException(403, "Email not verified")

    return get_all_templates(db)

@router.get("/{name}")
def get_template_detail(
    name: str,
    user=Depends(verify_firebase_token),
    db=Depends(get_db)
):
    if not user.get("email_verified", False):
        raise HTTPException(403, "Email not verified")

    from db.crud.template import get_template

    template = get_template(db, name)
    if not template:
        raise HTTPException(status_code=404, detail="Template not found")

    return template
