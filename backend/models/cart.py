from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid

class CartItem(BaseModel):
    productId: str
    name: str
    price: str
    image: str
    size: str
    quantity: int

class Cart(BaseModel):
    id: Optional[str] = Field(default_factory=lambda: str(uuid.uuid4()))
    sessionId: str
    userId: Optional[str] = None  # For registered users (future feature)
    items: List[CartItem] = []
    createdAt: Optional[datetime] = Field(default_factory=datetime.utcnow)
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)

    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class CartItemAdd(BaseModel):
    productId: str
    size: str
    quantity: int = 1
    sessionId: str

class CartItemUpdate(BaseModel):
    quantity: int