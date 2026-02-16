from db.models.user import User
from datetime import datetime

# GET USER
def get_user(db, user_id: str):
    return db.query(User).filter(User.user_id == user_id).first()


# CREATE USER
def create_user(db, user_id: str, username: str, avatar_url: str = None):
    new_user = User(
        user_id=user_id,
        username=username,
        avatar_url=avatar_url,
        score=0,
        rank="Newcomer"
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


# GET OR CREATE
def get_or_create_user(db, user_id: str, username: str, avatar_url: str = None):
    user = get_user(db, user_id)
    if user:
        return user

    return create_user(db, user_id, username, avatar_url)

