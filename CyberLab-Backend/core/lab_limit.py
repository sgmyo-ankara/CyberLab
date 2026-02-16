from db.crud.lab import get_user_labs

def user_active_lab_count(db, user_id: str):
    labs = get_user_labs(db, user_id)
    return len([x for x in labs if x.status == "running"])

def check_active_lab_limit(db, user_id: str):
    active = user_active_lab_count(db, user_id)
    return active < 1
