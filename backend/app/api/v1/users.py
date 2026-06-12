"""Users API Endpoints"""

from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, EmailStr
from typing import Optional

router = APIRouter()

class UserRegister(BaseModel):
    email: EmailStr
    password: str
    first_name: str
    last_name: str
    phone: Optional[str] = None

class UserResponse(BaseModel):
    id: str
    email: str
    first_name: str
    last_name: str
    user_type: str

@router.post("/auth/register", response_model=UserResponse)
async def register_user(user: UserRegister):
    """Register a new user"""
    # TODO: Hash password, save to database
    return {
        "id": "uuid-placeholder",
        "email": user.email,
        "first_name": user.first_name,
        "last_name": user.last_name,
        "user_type": "buyer"
    }

@router.post("/auth/login")
async def login_user(email: str, password: str):
    """Login user"""
    # TODO: Verify credentials, generate JWT
    return {
        "access_token": "jwt-token-placeholder",
        "token_type": "bearer",
        "user": {
            "id": "uuid-placeholder",
            "email": email
        }
    }

@router.get("/users/{user_id}", response_model=UserResponse)
async def get_user(user_id: str):
    """Get user by ID"""
    # TODO: Fetch from database
    return {
        "id": user_id,
        "email": "user@example.com",
        "first_name": "John",
        "last_name": "Doe",
        "user_type": "buyer"
    }

@router.get("/users/me")
async def get_current_user():
    """Get current authenticated user"""
    # TODO: Extract from JWT token
    return {
        "id": "user-id",
        "email": "user@example.com",
        "first_name": "John",
        "last_name": "Doe"
    }
