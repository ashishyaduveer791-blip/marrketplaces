"""Reviews endpoints"""

from fastapi import APIRouter, HTTPException, Depends, status
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.models import Review, Product
from app.core.security import get_current_user
from pydantic import BaseModel, Field
import uuid
from typing import List
from datetime import datetime

router = APIRouter()

class ReviewCreateRequest(BaseModel):
    product_id: uuid.UUID
    rating: int = Field(..., ge=1, le=5)
    title: str = Field(..., min_length=1, max_length=200)
    comment: str = Field(..., min_length=1)

class ReviewResponse(BaseModel):
    id: uuid.UUID
    product_id: uuid.UUID
    rating: int
    title: str
    comment: str
    helpful_count: int
    created_at: datetime

    class Config:
        from_attributes = True

@router.post("/products/{product_id}/reviews", response_model=ReviewResponse, status_code=status.HTTP_201_CREATED)
async def create_review(
    product_id: uuid.UUID,
    review: ReviewCreateRequest,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a review for a product"""
    # Check if product exists
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    # Create review
    new_review = Review(
        product_id=product_id,
        user_id=uuid.UUID(current_user["user_id"]),
        rating=review.rating,
        title=review.title,
        comment=review.comment
    )
    db.add(new_review)
    db.commit()
    db.refresh(new_review)
    
    # Update product rating
    reviews = db.query(Review).filter(Review.product_id == product_id).all()
    avg_rating = sum(r.rating for r in reviews) / len(reviews)
    product.rating = avg_rating
    product.review_count = len(reviews)
    db.commit()
    
    return new_review

@router.get("/products/{product_id}/reviews", response_model=List[ReviewResponse])
async def get_product_reviews(
    product_id: uuid.UUID,
    skip: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db)
):
    """Get reviews for a product"""
    reviews = db.query(Review).filter(
        Review.product_id == product_id
    ).offset(skip).limit(limit).all()
    return reviews

@router.put("/reviews/{review_id}/helpful")
async def mark_helpful(
    review_id: uuid.UUID,
    db: Session = Depends(get_db)
):
    """Mark review as helpful"""
    review = db.query(Review).filter(Review.id == review_id).first()
    if not review:
        raise HTTPException(status_code=404, detail="Review not found")
    
    review.helpful_count += 1
    db.commit()
    
    return {"helpful_count": review.helpful_count}
