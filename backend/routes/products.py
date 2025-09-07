from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from services.product_service import ProductService
from models.product import Product, ProductCreate, ProductUpdate
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/products", tags=["products"])

@router.get("/", response_model=List[dict])
async def get_products(
    category: Optional[str] = Query(None, description="Filter by category"),
    featured: Optional[bool] = Query(None, description="Filter by featured status"),
    limit: Optional[int] = Query(None, description="Limit number of results"),
    skip: Optional[int] = Query(0, description="Skip number of results")
):
    """Get all products with optional filtering"""
    try:
        product_service = ProductService()
        products = await product_service.get_all_products(
            category=category,
            featured=featured,
            limit=limit,
            skip=skip
        )
        return products
    except Exception as e:
        logger.error(f"Error getting products: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.get("/categories")
async def get_categories():
    """Get all product categories with counts"""
    try:
        product_service = ProductService()
        categories = await product_service.get_categories()
        return categories
    except Exception as e:
        logger.error(f"Error getting categories: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.get("/{product_id}")
async def get_product(product_id: str):
    """Get a single product by ID"""
    try:
        product_service = ProductService()
        product = await product_service.get_product_by_id(product_id)
        if not product:
            raise HTTPException(status_code=404, detail="Product not found")
        return product
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error getting product {product_id}: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.post("/", response_model=dict)
async def create_product(product: ProductCreate):
    """Create a new product"""
    try:
        product_service = ProductService()
        created_product = await product_service.create_product(product)
        return created_product
    except Exception as e:
        logger.error(f"Error creating product: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.put("/{product_id}")
async def update_product(product_id: str, product_update: ProductUpdate):
    """Update a product"""
    try:
        product_service = ProductService()
        updated_product = await product_service.update_product(product_id, product_update)
        if not updated_product:
            raise HTTPException(status_code=404, detail="Product not found")
        return updated_product
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating product {product_id}: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")