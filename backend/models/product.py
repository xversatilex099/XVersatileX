from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid

class Product(BaseModel):
    id: Optional[str] = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    price: str  # e.g., "39.99 - 43.99"
    category: str
    image: str  # Main image URL
    images: List[str]  # All product images
    sizes: List[str]
    description: str
    featured: bool = False
    inStock: bool = True
    createdAt: Optional[datetime] = Field(default_factory=datetime.utcnow)
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)

    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class ProductCreate(BaseModel):
    name: str
    price: str
    category: str
    image: str
    images: List[str]
    sizes: List[str]
    description: str
    featured: bool = False
    inStock: bool = True

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    price: Optional[str] = None
    category: Optional[str] = None
    image: Optional[str] = None
    images: Optional[List[str]] = None
    sizes: Optional[List[str]] = None
    description: Optional[str] = None
    featured: Optional[bool] = None
    inStock: Optional[bool] = None