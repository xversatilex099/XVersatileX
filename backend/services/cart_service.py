from typing import List, Optional, Dict, Any
from models.cart import Cart, CartItem, CartItemAdd, CartItemUpdate
from database import get_database, CARTS_COLLECTION
from services.product_service import ProductService
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

class CartService:
    def __init__(self):
        self.db = get_database()
        self.collection = self.db[CARTS_COLLECTION]
        self.product_service = ProductService()

    async def get_cart(self, session_id: str) -> Dict[str, Any]:
        """Get cart by session ID"""
        try:
            cart = await self.collection.find_one({"sessionId": session_id})
            
            if not cart:
                # Create new cart if doesn't exist
                new_cart = Cart(sessionId=session_id)
                await self.collection.insert_one(new_cart.dict())
                cart = new_cart.dict()
            
            # Clean up the data
            if "_id" in cart:
                cart["id"] = str(cart["_id"])
                del cart["_id"]
            
            return cart
            
        except Exception as e:
            logger.error(f"Error getting cart for session {session_id}: {e}")
            raise

    async def add_to_cart(self, cart_item: CartItemAdd) -> Dict[str, Any]:
        """Add item to cart"""
        try:
            # Get product details
            product = await self.product_service.get_product_by_id(cart_item.productId)
            if not product:
                raise ValueError(f"Product {cart_item.productId} not found")
            
            # Get or create cart
            cart = await self.get_cart(cart_item.sessionId)
            
            # Check if item already exists in cart
            existing_item = None
            for item in cart.get("items", []):
                if item["productId"] == cart_item.productId and item["size"] == cart_item.size:
                    existing_item = item
                    break
            
            if existing_item:
                # Update quantity
                existing_item["quantity"] += cart_item.quantity
            else:
                # Add new item
                new_item = CartItem(
                    productId=cart_item.productId,
                    name=product["name"],
                    price=product["price"],
                    image=product["image"],
                    size=cart_item.size,
                    quantity=cart_item.quantity
                )
                cart.setdefault("items", []).append(new_item.dict())
            
            # Update cart in database
            await self.collection.update_one(
                {"sessionId": cart_item.sessionId},
                {
                    "$set": {
                        "items": cart["items"],
                        "updatedAt": datetime.utcnow()
                    }
                }
            )
            
            return await self.get_cart(cart_item.sessionId)
            
        except Exception as e:
            logger.error(f"Error adding item to cart: {e}")
            raise

    async def update_cart_item(self, session_id: str, product_id: str, size: str, update_data: CartItemUpdate) -> Dict[str, Any]:
        """Update cart item quantity"""
        try:
            cart = await self.get_cart(session_id)
            
            # Find and update the item
            updated = False
            for item in cart.get("items", []):
                if item["productId"] == product_id and item["size"] == size:
                    if update_data.quantity <= 0:
                        # Remove item if quantity is 0 or less
                        cart["items"].remove(item)
                    else:
                        item["quantity"] = update_data.quantity
                    updated = True
                    break
            
            if updated:
                # Update cart in database
                await self.collection.update_one(
                    {"sessionId": session_id},
                    {
                        "$set": {
                            "items": cart["items"],
                            "updatedAt": datetime.utcnow()
                        }
                    }
                )
            
            return await self.get_cart(session_id)
            
        except Exception as e:
            logger.error(f"Error updating cart item: {e}")
            raise

    async def remove_from_cart(self, session_id: str, product_id: str, size: str) -> Dict[str, Any]:
        """Remove item from cart"""
        try:
            cart = await self.get_cart(session_id)
            
            # Remove the item
            cart["items"] = [
                item for item in cart.get("items", [])
                if not (item["productId"] == product_id and item["size"] == size)
            ]
            
            # Update cart in database
            await self.collection.update_one(
                {"sessionId": session_id},
                {
                    "$set": {
                        "items": cart["items"],
                        "updatedAt": datetime.utcnow()
                    }
                }
            )
            
            return await self.get_cart(session_id)
            
        except Exception as e:
            logger.error(f"Error removing item from cart: {e}")
            raise

    async def clear_cart(self, session_id: str) -> Dict[str, Any]:
        """Clear all items from cart"""
        try:
            await self.collection.update_one(
                {"sessionId": session_id},
                {
                    "$set": {
                        "items": [],
                        "updatedAt": datetime.utcnow()
                    }
                }
            )
            
            return await self.get_cart(session_id)
            
        except Exception as e:
            logger.error(f"Error clearing cart: {e}")
            raise