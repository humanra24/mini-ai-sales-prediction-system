from jose import jwt
from datetime import datetime, timedelta
from fastapi import HTTPException

SECRET_KEY = "supersecretkey"
ALGORITHM = "HS256"


def authenticate_user(username: str, password: str):

    if username == "admin" and password == "admin":
        return True

    return False


def create_token(username: str):

    payload = {
        "sub": username,
        "exp": datetime.utcnow() + timedelta(hours=2)
    }

    token = jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)

    return token