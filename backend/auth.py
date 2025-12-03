from fastapi import APIRouter, HTTPException, BackgroundTasks
from fastapi.responses import JSONResponse
from pydantic import BaseModel, Field
from typing import Optional
import motor.motor_asyncio
import os
from passlib.context import CryptContext
from jose import jwt
from uuid import uuid4
from datetime import datetime, timedelta
from dotenv import load_dotenv

load_dotenv()

# support both names (your .env has MONGO_URI)
MONGO_URI = os.getenv("MONGO_URI", os.getenv("MONGODB_URI", "mongodb://localhost:27017"))
DB_NAME = os.getenv("DB_NAME", "studybuddy")
JWT_SECRET = os.getenv("JWT_SECRET", "change-this-secret")
JWT_ALGO = "HS256"
ACCESS_EXPIRE_MINUTES = 60 * 24 * 7  # 7 days

client = motor.motor_asyncio.AsyncIOMotorClient(MONGO_URI)
db = client[DB_NAME]
users = db["users"]

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
router = APIRouter(prefix="/auth", tags=["auth"])


class SignupIn(BaseModel):
    username: str = Field(..., min_length=3, pattern="^[a-zA-Z0-9_\\-]+$")
    name: Optional[str] = Field(None, min_length=1)
    password: str = Field(..., min_length=6)
    role: str = Field("student", pattern="^(student|teacher|parent)$")


class LoginIn(BaseModel):
    username: str
    password: str


def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)


def create_access_token(sub: str, expires_delta: Optional[timedelta] = None):
    """Return a JWT with numeric exp (Unix timestamp) — clients/validators expect numeric exp."""
    to_encode = {"sub": sub}
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=ACCESS_EXPIRE_MINUTES))
    to_encode.update({"exp": int(expire.timestamp())})
    return jwt.encode(to_encode, JWT_SECRET, algorithm=JWT_ALGO)


@router.post("/signup")
async def signup(payload: SignupIn, background_tasks: BackgroundTasks):
    # ensure unique username
    existing = await users.find_one({"username": payload.username.lower()})
    if existing:
        raise HTTPException(status_code=400, detail="Username already taken")

    user_doc = {
        "username": payload.username.lower(),
        "name": payload.name or "",
        "password_hash": hash_password(payload.password),
        "role": payload.role,
        "is_verified": True,  # no email verification in username-only flow
        "created_at": datetime.utcnow(),
    }
    result = await users.insert_one(user_doc)
    return JSONResponse({"msg": "Signup successful", "user_id": str(result.inserted_id)})


@router.post("/login")
async def login(payload: LoginIn):
    user = await users.find_one({"username": payload.username.lower()})
    if not user:
        raise HTTPException(status_code=400, detail="Invalid credentials")
    if not verify_password(payload.password, user["password_hash"]):
        raise HTTPException(status_code=400, detail="Invalid credentials")
    token = create_access_token(str(user["_id"]))
    return {"access_token": token, "token_type": "bearer", "user": {"username": user["username"], "name": user.get("name",""), "role": user.get("role","student")}}