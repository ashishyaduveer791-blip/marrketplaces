"""Authentication schemas"""

from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime
import uuid

class UserRegisterRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=8)
    first_name: str = Field(..., min_length=1, max_length=100)
    last_name: str = Field(..., min_length=1, max_length=100)
    phone: Optional[str] = None

    class Config:
        schema_extra = {
            "example": {
                "email": "user@example.com",
                "password": "SecurePass123!",
                "first_name": "John",
                "last_name": "Doe",
                "phone": "+1234567890"
            }
        }

class UserLoginRequest(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: uuid.UUID
    email: str
    first_name: str
    last_name: str
    user_type: str
    kyc_verified: bool
    status: str
    created_at: datetime

    class Config:
        from_attributes = True

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in: int

class ProductCreateRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    description: str
    category: str = Field(..., min_length=1, max_length=100)
    price: float = Field(..., gt=0)
    discount_percentage: float = Field(default=0, ge=0, le=100)
    stock_quantity: int = Field(default=0, ge=0)
    images: Optional[list[str]] = None
    tags: Optional[list[str]] = None

class ProductResponse(BaseModel):
    id: uuid.UUID
    name: str
    description: str
    category: str
    price: float
    discount_percentage: float
    stock_quantity: int
    status: str
    rating: float
    review_count: int
    created_at: datetime

    class Config:
        from_attributes = True

class OrderItemRequest(BaseModel):
    product_id: uuid.UUID
    quantity: int = Field(..., gt=0)

class OrderCreateRequest(BaseModel):
    items: list[OrderItemRequest]
    delivery_address: dict
    notes: Optional[str] = None

class OrderResponse(BaseModel):
    id: uuid.UUID
    total_amount: float
    status: str
    estimated_delivery: Optional[datetime]
    created_at: datetime

    class Config:
        from_attributes = True

class PaymentCreateRequest(BaseModel):
    order_id: uuid.UUID
    payment_method: str
    amount: float

class PaymentResponse(BaseModel):
    id: uuid.UUID
    order_id: uuid.UUID
    amount: float
    payment_method: str
    status: str
    transaction_id: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True
