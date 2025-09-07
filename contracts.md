# XVersatileX E-commerce API Contracts

## Current Implementation Status
✅ **Frontend Complete** - All pages and functionality implemented with mock data
✅ **Design Complete** - Bold red, black, purple streetwear theme applied
🔄 **Backend Required** - API endpoints needed for full functionality

## Mock Data Location
- **File**: `/app/frontend/src/mock/products.js`
- **Contains**: 12 products, categories, cart storage functionality
- **Product Categories**: T-shirts, Hoodies, Jackets, Accessories

## Required API Endpoints

### 1. Products API
```
GET /api/products
- Returns all products with pagination
- Query params: category, sort, limit, offset, price_min, price_max

GET /api/products/:id
- Returns single product details
- Includes: images, sizes, description, pricing

GET /api/categories
- Returns all product categories with counts

POST /api/products (Admin only)
- Create new product
- Requires: name, price, category, sizes, images, description
```

### 2. Cart API
```
GET /api/cart/:session_id
- Returns cart items for session/user

POST /api/cart
- Add item to cart
- Body: { product_id, size, quantity, session_id }

PUT /api/cart/:item_id
- Update cart item quantity
- Body: { quantity }

DELETE /api/cart/:item_id
- Remove item from cart
```

### 3. Orders API
```
POST /api/orders
- Create new order from cart
- Body: shipping_info, payment_info, cart_items
- Returns: order_id, total, status

GET /api/orders/:order_id
- Get order details and status

GET /api/orders/user/:user_id
- Get user's order history
```

### 4. User Authentication (Optional for MVP)
```
POST /api/auth/register
- User registration
- Body: { email, password, firstName, lastName }

POST /api/auth/login
- User login
- Returns: JWT token

GET /api/auth/profile
- Get user profile (requires auth)
```

## Database Schema

### Products Collection
```javascript
{
  _id: ObjectId,
  name: String,
  price: String, // e.g., "39.99 - 43.99"
  category: String,
  image: String, // Main image URL
  images: [String], // All product images
  sizes: [String],
  description: String,
  featured: Boolean,
  inStock: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Cart Collection
```javascript
{
  _id: ObjectId,
  sessionId: String, // For guest users
  userId: ObjectId, // For registered users (optional)
  items: [{
    productId: ObjectId,
    name: String,
    price: String,
    image: String,
    size: String,
    quantity: Number
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Orders Collection
```javascript
{
  _id: ObjectId,
  orderId: String, // Human-readable ID like "#12345"
  userId: ObjectId, // Optional for guest checkout
  items: [{
    productId: ObjectId,
    name: String,
    price: String,
    size: String,
    quantity: Number
  }],
  shippingInfo: {
    firstName: String,
    lastName: String,
    email: String,
    phone: String,
    address: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  paymentInfo: {
    // Store minimal payment info for reference
    last4: String,
    cardType: String
  },
  subtotal: Number,
  shipping: Number,
  tax: Number,
  total: Number,
  status: String, // 'processing', 'shipped', 'delivered', 'cancelled'
  createdAt: Date,
  updatedAt: Date
}
```

## Frontend Integration Points

### Current Mock Functions to Replace
1. **cartStorage.get()** → Replace with API call to `GET /api/cart/:session_id`
2. **cartStorage.add()** → Replace with API call to `POST /api/cart`
3. **cartStorage.remove()** → Replace with API call to `DELETE /api/cart/:item_id`
4. **products array** → Replace with API call to `GET /api/products`
5. **featuredProducts** → Replace with API call to `GET /api/products?featured=true`

### Session Management
- Use browser sessionStorage for guest cart session IDs
- Generate UUID for new sessions
- Transition guest carts to user carts on login (future feature)

## Implementation Priority
1. **High Priority**: Products API, Cart API
2. **Medium Priority**: Orders API for checkout functionality
3. **Low Priority**: User authentication (can use guest checkout for MVP)

## Notes
- All product images currently use placeholder URLs (`/api/placeholder/400/400`)
- Mock data includes realistic pricing in euros (€)
- Cart functionality includes size selection and quantity management
- Order processing currently shows success message and clears cart
- All API responses should include proper error handling and status codes