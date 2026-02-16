import re
from fastapi import HTTPException

USERNAME_REGEX = re.compile(r"^[a-z0-9_]{3,20}$")

RESERVED_USERNAMES = {
    "admin", "root", "support", "staff", "system",
    "pentestmap", "moderator", "api", "auth",
    "login", "signup", "null", "undefined"
}

def validate_username(username: str) -> str:
    if not username:
        raise HTTPException(400, "Username is required")

    username = username.strip().lower()

    if not USERNAME_REGEX.match(username):
        raise HTTPException(
            400,
            "Username must be 3–20 chars and contain only a-z, 0-9 or _"
        )

    if username in RESERVED_USERNAMES:
        raise HTTPException(403, "This username is reserved")

    if username.isdigit():
        raise HTTPException(400, "Username cannot be only numbers")

    if "__" in username:
        raise HTTPException(400, "Username cannot contain consecutive underscores")

    return username
