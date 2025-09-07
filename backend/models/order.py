from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid
import random
import string

def generate_order_id():
    return f"#{random.randint(10000, 99999)}"

class OrderItem(BaseModel):
    productId: str
    name: str
    price: str
    size: str
    quantity: int

class ShippingInfo(BaseModel):
    firstName: str
    lastName: str
    email: str
    phone: Optional[str] = None
    address: str
    city: str
    state: str
    zipCode: str
    country: str

class PaymentInfo(BaseModel):
    # Store minimal payment info for reference (never store sensitive data)
    last4: str
    cardType: str

class Order(BaseModel):
    id: Optional[str] = Field(default_factory=lambda: str(uuid.uuid4()))
    orderId: str = Field(default_factory=generate_order_id)
    userId: Optional[str] = None  # Optional for guest checkout
    items: List[OrderItem]
    shippingInfo: ShippingInfo
    paymentInfo: PaymentInfo
    subtotal: float
    shipping: float
    tax: float
    total: float
    status: str = "processing"  # processing, shipped, delivered, cancelled
    createdAt: Optional[datetime] = Field(default_factory=datetime.utcnow)
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)

    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class OrderCreate(BaseModel):
    items: List[OrderItem]
    shippingInfo: ShippingInfo
    paymentInfo: PaymentInfo
    subtotal: float
    shipping: float
    tax: float
    total: float
    sessionId: str  # To link with cart