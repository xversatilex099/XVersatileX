from fastapi import APIRouter, HTTPException
from services.cart_service import CartService
from models.cart import CartItemAdd, CartItemUpdate
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/cart", tags=["cart"])

@router.get("/{session_id}")
async def get_cart(session_id: str):
    """Get cart by session ID"""
    try:
        cart_service = CartService()
        cart = await cart_service.get_cart(session_id)
        return cart
    except Exception as e:
        logger.error(f"Error getting cart: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.post("/")
async def add_to_cart(cart_item: CartItemAdd):
    """Add item to cart"""
    try:
        cart_service = CartService()
        cart = await cart_service.add_to_cart(cart_item)
        return cart
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        logger.error(f"Error adding to cart: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.put("/{session_id}/items/{product_id}/{size}")
async def update_cart_item(session_id: str, product_id: str, size: str, update_data: CartItemUpdate):
    """Update cart item quantity"""
    try:
        cart_service = CartService()
        cart = await cart_service.update_cart_item(session_id, product_id, size, update_data)
        return cart
    except Exception as e:
        logger.error(f"Error updating cart item: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.delete("/{session_id}/items/{product_id}/{size}")
async def remove_from_cart(session_id: str, product_id: str, size: str):
    """Remove item from cart"""
    try:
        cart_service = CartService()
        cart = await cart_service.remove_from_cart(session_id, product_id, size)
        return cart
    except Exception as e:
        logger.error(f"Error removing from cart: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.delete("/{session_id}")
async def clear_cart(session_id: str):
    """Clear all items from cart"""
    try:
        cart_service = CartService()
        cart = await cart_service.clear_cart(session_id)
        return cart
    except Exception as e:
        logger.error(f"Error clearing cart: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")