from fastapi import HTTPException, Header
from jose import jwt
import os

SECRET_KEY = os.getenv("JWT_SECRET", "nueralentropy-secret")
ALGORITHM = "HS256"

def create_token(data: dict):
    return jwt.encode(data, SECRET_KEY, algorithm=ALGORITHM)

def verify_token(authorization: str = Header(None)):
    if not authorization:
        raise HTTPException(status_code=401, detail="No token provided")
    try:
        token = authorization.split(" ")[1]
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload 
    except:
        raise HTTPException(status_code=401, detail="Invalid token")