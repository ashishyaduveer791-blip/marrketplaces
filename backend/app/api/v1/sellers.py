"""Seller endpoints"""

from fastapi import APIRouter, HTTPException, Depends, status
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.schemas.schemas import ProductCreateRequest, ProductResponse
from app.models.models import Product
from app.core.security import get_current_user
import uuid
from typing import List

router = APIRouter()

@router.post("/sellers/products", response_model=ProductResponse, status_code=status.HTTP_201_CREATED)
async def create_product(
    product: ProductCreateRequest,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new product as seller"""
    new_product = Product(
        seller_id=uuid.UUID(current_user["user_id"]),
        name=product.name,
        description=product.description,
        category=product.category,
        price=product.price,
        discount_percentage=product.discount_percentage,
        stock_quantity=product.stock_quantity,
        images=product.images or [],
        tags=product.tags or []
    )
    db.add(new_product)
    db.commit()
    db.refresh(new_product)
    return new_product

@router.get("/sellers/products", response_model=List[ProductResponse])
async def get_seller_products(
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 20
):
    """Get all products by current seller"""
    products = db.query(Product).filter(
        Product.seller_id == uuid.UUID(current_user["user_id"])
    ).offset(skip).limit(limit).all()
    return products

@router.put("/sellers/products/{product_id}", response_model=ProductResponse)
async def update_product(
    product_id: uuid.UUID,
    product_update: ProductCreateRequest,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update product"""
    product = db.query(Product).filter(
        Product.id == product_id,
        Product.seller_id == uuid.UUID(current_user["user_id"])
    ).first()
    
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    product.name = product_update.name
    product.description = product_update.description
    product.category = product_update.category
    product.price = product_update.price
    product.discount_percentage = product_update.discount_percentage
    product.stock_quantity = product_update.stock_quantity
    
    db.commit()
    db.refresh(product)
    return product

@router.delete("/sellers/products/{product_id}")
async def delete_product(
    product_id: uuid.UUID,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete product"""
    product = db.query(Product).filter(
        Product.id == product_id,
        Product.seller_id == uuid.UUID(current_user["user_id"])
    ).first()
    
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    db.delete(product)
    db.commit()
    
    return {"message": "Product deleted successfully"}

@router.get("/sellers/dashboard")
async def get_seller_dashboard(
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get seller dashboard with analytics"""
    seller_id = uuid.UUID(current_user["user_id"])
    
    # Get product count
    product_count = db.query(Product).filter(Product.seller_id == seller_id).count()
    
    # Get total sales
    from app.models.models import OrderItem
    total_sales = db.query(OrderItem).join(
        Product, OrderItem.product_id == Product.id
    ).filter(Product.seller_id == seller_id).count()
    
    return {
        "product_count": product_count,
        "total_sales": total_sales,
        "seller_id": str(seller_id)
    }
