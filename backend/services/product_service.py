from typing import List, Optional, Dict, Any
from models.product import Product, ProductCreate, ProductUpdate
from database import get_database, PRODUCTS_COLLECTION
from bson import ObjectId
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

class ProductService:
    def __init__(self):
        self.db = get_database()
        self.collection = self.db[PRODUCTS_COLLECTION]

    async def get_all_products(
        self, 
        category: Optional[str] = None,
        featured: Optional[bool] = None,
        limit: Optional[int] = None,
        skip: Optional[int] = None
    ) -> List[Dict[str, Any]]:
        """Get all products with optional filtering"""
        try:
            query = {}
            
            if category and category != "all":
                query["category"] = category
            
            if featured is not None:
                query["featured"] = featured

            cursor = self.collection.find(query)
            
            if skip:
                cursor = cursor.skip(skip)
            if limit:
                cursor = cursor.limit(limit)

            products = await cursor.to_list(length=None)
            
            # Convert ObjectId to string and clean up the data
            for product in products:
                if "_id" in product:
                    product["id"] = str(product["_id"])
                    del product["_id"]
            
            return products
            
        except Exception as e:
            logger.error(f"Error getting products: {e}")
            raise

    async def get_product_by_id(self, product_id: str) -> Optional[Dict[str, Any]]:
        """Get a single product by ID"""
        try:
            # Try to find by custom id first, then by ObjectId
            product = await self.collection.find_one({"id": product_id})
            
            if not product:
                # Try with ObjectId if it's a valid ObjectId string
                try:
                    product = await self.collection.find_one({"_id": ObjectId(product_id)})
                except:
                    pass
            
            if product:
                if "_id" in product:
                    product["id"] = str(product["_id"])
                    del product["_id"]
                return product
            
            return None
            
        except Exception as e:
            logger.error(f"Error getting product {product_id}: {e}")
            return None

    async def create_product(self, product_data: ProductCreate) -> Dict[str, Any]:
        """Create a new product"""
        try:
            product = Product(**product_data.dict())
            result = await self.collection.insert_one(product.dict())
            
            # Get the created product
            created_product = await self.collection.find_one({"_id": result.inserted_id})
            if created_product:
                created_product["id"] = str(created_product["_id"])
                del created_product["_id"]
            
            return created_product
            
        except Exception as e:
            logger.error(f"Error creating product: {e}")
            raise

    async def update_product(self, product_id: str, update_data: ProductUpdate) -> Optional[Dict[str, Any]]:
        """Update a product"""
        try:
            update_dict = {k: v for k, v in update_data.dict().items() if v is not None}
            
            if not update_dict:
                return await self.get_product_by_id(product_id)
            
            # Add updated timestamp
            update_dict["updatedAt"] = datetime.utcnow()
            
            result = await self.collection.update_one(
                {"id": product_id},
                {"$set": update_dict}
            )
            
            if result.modified_count > 0:
                return await self.get_product_by_id(product_id)
            
            return None
            
        except Exception as e:
            logger.error(f"Error updating product {product_id}: {e}")
            return None

    async def get_categories(self) -> List[Dict[str, Any]]:
        """Get all categories with product counts"""
        try:
            pipeline = [
                {"$group": {"_id": "$category", "count": {"$sum": 1}}},
                {"$sort": {"_id": 1}}
            ]
            
            categories_cursor = self.collection.aggregate(pipeline)
            categories_data = await categories_cursor.to_list(length=None)
            
            categories = []
            total_count = 0
            
            for cat in categories_data:
                categories.append({
                    "id": cat["_id"],
                    "name": cat["_id"].title().replace("-", " "),
                    "count": cat["count"]
                })
                total_count += cat["count"]
            
            # Add "All Products" category at the beginning
            categories.insert(0, {
                "id": "all",
                "name": "All Products", 
                "count": total_count
            })
            
            return categories
            
        except Exception as e:
            logger.error(f"Error getting categories: {e}")
            return []