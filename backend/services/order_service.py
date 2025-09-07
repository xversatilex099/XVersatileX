from typing import List, Optional, Dict, Any
from models.order import Order, OrderCreate, OrderItem
from database import get_database, ORDERS_COLLECTION
from services.cart_service import CartService
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

class OrderService:
    def __init__(self):
        self.db = get_database()
        self.collection = self.db[ORDERS_COLLECTION]
        self.cart_service = CartService()

    async def create_order(self, order_data: OrderCreate) -> Dict[str, Any]:
        """Create a new order"""
        try:
            # Create order
            order = Order(
                items=order_data.items,
                shippingInfo=order_data.shippingInfo,
                paymentInfo=order_data.paymentInfo,
                subtotal=order_data.subtotal,
                shipping=order_data.shipping,
                tax=order_data.tax,
                total=order_data.total
            )
            
            # Insert into database
            result = await self.collection.insert_one(order.dict())
            
            # Clear the cart after successful order
            await self.cart_service.clear_cart(order_data.sessionId)
            
            # Get the created order
            created_order = await self.collection.find_one({"_id": result.inserted_id})
            if created_order:
                created_order["id"] = str(created_order["_id"])
                del created_order["_id"]
            
            return created_order
            
        except Exception as e:
            logger.error(f"Error creating order: {e}")
            raise

    async def get_order_by_id(self, order_id: str) -> Optional[Dict[str, Any]]:
        """Get order by ID"""
        try:
            # Try to find by custom id first, then by orderId
            order = await self.collection.find_one({"id": order_id})
            
            if not order:
                order = await self.collection.find_one({"orderId": order_id})
            
            if order:
                if "_id" in order:
                    order["id"] = str(order["_id"])
                    del order["_id"]
                return order
            
            return None
            
        except Exception as e:
            logger.error(f"Error getting order {order_id}: {e}")
            return None

    async def get_orders_by_user(self, user_id: str, limit: int = 10) -> List[Dict[str, Any]]:
        """Get orders by user ID"""
        try:
            cursor = self.collection.find({"userId": user_id}).sort("createdAt", -1).limit(limit)
            orders = await cursor.to_list(length=None)
            
            # Clean up the data
            for order in orders:
                if "_id" in order:
                    order["id"] = str(order["_id"])
                    del order["_id"]
            
            return orders
            
        except Exception as e:
            logger.error(f"Error getting orders for user {user_id}: {e}")
            return []

    async def update_order_status(self, order_id: str, status: str) -> Optional[Dict[str, Any]]:
        """Update order status"""
        try:
            valid_statuses = ["processing", "shipped", "delivered", "cancelled"]
            if status not in valid_statuses:
                raise ValueError(f"Invalid status. Must be one of: {valid_statuses}")
            
            result = await self.collection.update_one(
                {"orderId": order_id},
                {
                    "$set": {
                        "status": status,
                        "updatedAt": datetime.utcnow()
                    }
                }
            )
            
            if result.modified_count > 0:
                return await self.get_order_by_id(order_id)
            
            return None
            
        except Exception as e:
            logger.error(f"Error updating order status: {e}")
            return None