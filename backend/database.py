from motor.motor_asyncio import AsyncIOMotorClient
import os
from typing import Optional

class Database:
    client: Optional[AsyncIOMotorClient] = None
    database = None

# Global database instance
db_instance = Database()

async def connect_to_mongo():
    """Create database connection"""
    db_instance.client = AsyncIOMotorClient(os.environ['MONGO_URL'])
    db_instance.database = db_instance.client[os.environ['DB_NAME']]
    print("Connected to MongoDB")

async def close_mongo_connection():
    """Close database connection"""
    if db_instance.client:
        db_instance.client.close()
        print("Disconnected from MongoDB")

def get_database():
    """Get database instance"""
    return db_instance.database

# Collection names
PRODUCTS_COLLECTION = "products"
CARTS_COLLECTION = "carts"
ORDERS_COLLECTION = "orders"