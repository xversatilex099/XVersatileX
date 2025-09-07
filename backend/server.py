from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List
import uuid
from datetime import datetime

# Import our new modules
from database import connect_to_mongo, close_mongo_connection
from routes import products, cart, orders

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create the main app without a prefix
app = FastAPI(title="XVersatileX E-commerce API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Legacy models for compatibility
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

# Legacy routes for compatibility
@api_router.get("/")
async def root():
    return {"message": "XVersatileX API - Ready to serve streetwear!"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    from database import get_database
    db = get_database()
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    from database import get_database
    db = get_database()
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

# Include the new API routes
api_router.include_router(products.router)
api_router.include_router(cart.router)
api_router.include_router(orders.router)

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_db_client():
    await connect_to_mongo()
    # Initialize sample data
    await initialize_sample_data()

@app.on_event("shutdown")
async def shutdown_db_client():
    await close_mongo_connection()

async def initialize_sample_data():
    """Initialize the database with sample products from mock data"""
    try:
        from database import get_database, PRODUCTS_COLLECTION
        db = get_database()
        collection = db[PRODUCTS_COLLECTION]
        
        # Check if products already exist
        existing_count = await collection.count_documents({})
        if existing_count > 0:
            logger.info(f"Database already has {existing_count} products")
            return
        
        # Sample products based on mock data
        sample_products = [
            {
                "id": "1",
                "name": "Oversized Heavyweight T-shirt",
                "price": "39.99 - 43.99",
                "category": "t-shirts",
                "image": "/api/placeholder/400/400",
                "images": ["/api/placeholder/400/400", "/api/placeholder/400/400", "/api/placeholder/400/400"],
                "sizes": ["S", "M", "L", "XL", "XXL"],
                "description": "Premium oversized heavyweight cotton t-shirt with XVersatileX branding",
                "featured": True,
                "inStock": True,
                "createdAt": datetime.utcnow(),
                "updatedAt": datetime.utcnow()
            },
            {
                "id": "2",
                "name": "Crop Versatile Hoodie",
                "price": "64.99",
                "category": "hoodies",
                "image": "/api/placeholder/400/400",
                "images": ["/api/placeholder/400/400", "/api/placeholder/400/400"],
                "sizes": ["XS", "S", "M", "L", "XL"],
                "description": "Stylish cropped hoodie perfect for streetwear fashion",
                "featured": True,
                "inStock": True,
                "createdAt": datetime.utcnow(),
                "updatedAt": datetime.utcnow()
            },
            {
                "id": "3",
                "name": "Short Sleeve X Black T-shirt",
                "price": "28.99 - 30.99",
                "category": "t-shirts",
                "image": "/api/placeholder/400/400",
                "images": ["/api/placeholder/400/400", "/api/placeholder/400/400"],
                "sizes": ["S", "M", "L", "XL"],
                "description": "Classic black fitted t-shirt with X logo branding",
                "featured": True,
                "inStock": True,
                "createdAt": datetime.utcnow(),
                "updatedAt": datetime.utcnow()
            },
            {
                "id": "4",
                "name": "Short Sleeve X T-shirt",
                "price": "28.99 - 30.99",
                "category": "t-shirts",
                "image": "/api/placeholder/400/400",
                "images": ["/api/placeholder/400/400", "/api/placeholder/400/400"],
                "sizes": ["S", "M", "L", "XL", "XXL"],
                "description": "Versatile short sleeve t-shirt with signature X design",
                "featured": False,
                "inStock": True,
                "createdAt": datetime.utcnow(),
                "updatedAt": datetime.utcnow()
            },
            {
                "id": "5",
                "name": "Men's Versatile T-shirt",
                "price": "36.99",
                "category": "t-shirts",
                "image": "/api/placeholder/400/400",
                "images": ["/api/placeholder/400/400", "/api/placeholder/400/400"],
                "sizes": ["S", "M", "L", "XL"],
                "description": "All-over print men's crew neck t-shirt with unique design",
                "featured": False,
                "inStock": True,
                "createdAt": datetime.utcnow(),
                "updatedAt": datetime.utcnow()
            },
            {
                "id": "6",
                "name": "Men's Premium Cotton T-shirt",
                "price": "49.99 - 54.99",
                "category": "t-shirts",
                "image": "/api/placeholder/400/400",
                "images": ["/api/placeholder/400/400", "/api/placeholder/400/400"],
                "sizes": ["S", "M", "L", "XL", "XXL"],
                "description": "Premium quality cotton t-shirt for ultimate comfort",
                "featured": False,
                "inStock": True,
                "createdAt": datetime.utcnow(),
                "updatedAt": datetime.utcnow()
            },
            {
                "id": "7",
                "name": "Cuffed Beanie",
                "price": "25.99",
                "category": "accessories",
                "image": "/api/placeholder/400/400",
                "images": ["/api/placeholder/400/400"],
                "sizes": ["One Size"],
                "description": "Classic cuffed beanie perfect for streetwear style",
                "featured": False,
                "inStock": True,
                "createdAt": datetime.utcnow(),
                "updatedAt": datetime.utcnow()
            },
            {
                "id": "8",
                "name": "Versatile Hoodie",
                "price": "66.99",
                "category": "hoodies",
                "image": "/api/placeholder/400/400",
                "images": ["/api/placeholder/400/400", "/api/placeholder/400/400"],
                "sizes": ["S", "M", "L", "XL", "XXL"],
                "description": "All-over print recycled unisex hoodie with versatile design",
                "featured": False,
                "inStock": True,
                "createdAt": datetime.utcnow(),
                "updatedAt": datetime.utcnow()
            },
            {
                "id": "9",
                "name": "Essential Eco X Hoodie 2",
                "price": "72.99",
                "category": "hoodies",
                "image": "/api/placeholder/400/400",
                "images": ["/api/placeholder/400/400", "/api/placeholder/400/400"],
                "sizes": ["S", "M", "L", "XL"],
                "description": "Eco-friendly essential hoodie made from sustainable materials",
                "featured": False,
                "inStock": True,
                "createdAt": datetime.utcnow(),
                "updatedAt": datetime.utcnow()
            },
            {
                "id": "10",
                "name": "Essential Eco X Hoodie",
                "price": "72.99",
                "category": "hoodies",
                "image": "/api/placeholder/400/400",
                "images": ["/api/placeholder/400/400", "/api/placeholder/400/400"],
                "sizes": ["S", "M", "L", "XL", "XXL"],
                "description": "Premium eco-friendly hoodie with X branding",
                "featured": False,
                "inStock": True,
                "createdAt": datetime.utcnow(),
                "updatedAt": datetime.utcnow()
            },
            {
                "id": "11",
                "name": "Men's Long Sleeve Tee",
                "price": "59.99",
                "category": "t-shirts",
                "image": "/api/placeholder/400/400",
                "images": ["/api/placeholder/400/400", "/api/placeholder/400/400"],
                "sizes": ["S", "M", "L", "XL"],
                "description": "Long sleeve tee perfect for layering and casual wear",
                "featured": False,
                "inStock": True,
                "createdAt": datetime.utcnow(),
                "updatedAt": datetime.utcnow()
            },
            {
                "id": "12",
                "name": "Black Bomber X Jacket",
                "price": "69.99",
                "category": "jackets",
                "image": "/api/placeholder/400/400",
                "images": ["/api/placeholder/400/400", "/api/placeholder/400/400"],
                "sizes": ["S", "M", "L", "XL", "XXL"],
                "description": "All-over print unisex bomber jacket with signature X pattern",
                "featured": True,
                "inStock": True,
                "createdAt": datetime.utcnow(),
                "updatedAt": datetime.utcnow()
            }
        ]
        
        # Insert sample products
        await collection.insert_many(sample_products)
        logger.info(f"Initialized database with {len(sample_products)} sample products")
        
    except Exception as e:
        logger.error(f"Error initializing sample data: {e}")
