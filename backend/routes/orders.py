from fastapi import APIRouter, HTTPException
from typing import List
from services.order_service import OrderService
from models.order import OrderCreate
import logging

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/orders", tags=["orders"])

@router.post("/")
async def create_order(order_data: OrderCreate):
    """Create a new order"""
    try:
        order_service = OrderService()
        order = await order_service.create_order(order_data)
        return order
    except Exception as e:
        logger.error(f"Error creating order: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.get("/{order_id}")
async def get_order(order_id: str):
    """Get order by ID"""
    try:
        order_service = OrderService()
        order = await order_service.get_order_by_id(order_id)
        if not order:
            raise HTTPException(status_code=404, detail="Order not found")
        return order
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error getting order: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.get("/user/{user_id}")
async def get_user_orders(user_id: str, limit: int = 10):
    """Get orders by user ID"""
    try:
        order_service = OrderService()
        orders = await order_service.get_orders_by_user(user_id, limit)
        return orders
    except Exception as e:
        logger.error(f"Error getting user orders: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.patch("/{order_id}/status")
async def update_order_status(order_id: str, status: str):
    """Update order status"""
    try:
        order_service = OrderService()
        order = await order_service.update_order_status(order_id, status)
        if not order:
            raise HTTPException(status_code=404, detail="Order not found")
        return order
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating order status: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")