export const products = [
  {
    id: 1,
    name: "Oversized Heavyweight T-shirt",
    price: "39.99 - 43.99",
    category: "t-shirts",
    image: "/api/placeholder/400/400",
    images: ["/api/placeholder/400/400", "/api/placeholder/400/400", "/api/placeholder/400/400"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Premium oversized heavyweight cotton t-shirt with XVersatileX branding",
    featured: true,
    inStock: true
  },
  {
    id: 2,
    name: "Crop Versatile Hoodie",
    price: "64.99",
    category: "hoodies",
    image: "/api/placeholder/400/400",
    images: ["/api/placeholder/400/400", "/api/placeholder/400/400"],
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Stylish cropped hoodie perfect for streetwear fashion",
    featured: true,
    inStock: true
  },
  {
    id: 3,
    name: "Short Sleeve X Black T-shirt",
    price: "28.99 - 30.99",
    category: "t-shirts",
    image: "/api/placeholder/400/400",
    images: ["/api/placeholder/400/400", "/api/placeholder/400/400"],
    sizes: ["S", "M", "L", "XL"],
    description: "Classic black fitted t-shirt with X logo branding",
    featured: true,
    inStock: true
  },
  {
    id: 4,
    name: "Short Sleeve X T-shirt",
    price: "28.99 - 30.99",
    category: "t-shirts",
    image: "/api/placeholder/400/400",
    images: ["/api/placeholder/400/400", "/api/placeholder/400/400"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Versatile short sleeve t-shirt with signature X design",
    featured: false,
    inStock: true
  },
  {
    id: 5,
    name: "Men's Versatile T-shirt",
    price: "36.99",
    category: "t-shirts",
    image: "/api/placeholder/400/400",
    images: ["/api/placeholder/400/400", "/api/placeholder/400/400"],
    sizes: ["S", "M", "L", "XL"],
    description: "All-over print men's crew neck t-shirt with unique design",
    featured: false,
    inStock: true
  },
  {
    id: 6,
    name: "Men's Premium Cotton T-shirt",
    price: "49.99 - 54.99",
    category: "t-shirts",
    image: "/api/placeholder/400/400",
    images: ["/api/placeholder/400/400", "/api/placeholder/400/400"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Premium quality cotton t-shirt for ultimate comfort",
    featured: false,
    inStock: true
  },
  {
    id: 7,
    name: "Cuffed Beanie",
    price: "25.99",
    category: "accessories",
    image: "/api/placeholder/400/400",
    images: ["/api/placeholder/400/400"],
    sizes: ["One Size"],
    description: "Classic cuffed beanie perfect for streetwear style",
    featured: false,
    inStock: true
  },
  {
    id: 8,
    name: "Versatile Hoodie",
    price: "66.99",
    category: "hoodies",
    image: "/api/placeholder/400/400",
    images: ["/api/placeholder/400/400", "/api/placeholder/400/400"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "All-over print recycled unisex hoodie with versatile design",
    featured: false,
    inStock: true
  },
  {
    id: 9,
    name: "Essential Eco X Hoodie 2",
    price: "72.99",
    category: "hoodies",
    image: "/api/placeholder/400/400",
    images: ["/api/placeholder/400/400", "/api/placeholder/400/400"],
    sizes: ["S", "M", "L", "XL"],
    description: "Eco-friendly essential hoodie made from sustainable materials",
    featured: false,
    inStock: true
  },
  {
    id: 10,
    name: "Essential Eco X Hoodie",
    price: "72.99",
    category: "hoodies",
    image: "/api/placeholder/400/400",
    images: ["/api/placeholder/400/400", "/api/placeholder/400/400"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Premium eco-friendly hoodie with X branding",
    featured: false,
    inStock: true
  },
  {
    id: 11,
    name: "Men's Long Sleeve Tee",
    price: "59.99",
    category: "t-shirts",
    image: "/api/placeholder/400/400",
    images: ["/api/placeholder/400/400", "/api/placeholder/400/400"],
    sizes: ["S", "M", "L", "XL"],
    description: "Long sleeve tee perfect for layering and casual wear",
    featured: false,
    inStock: true
  },
  {
    id: 12,
    name: "Black Bomber X Jacket",
    price: "69.99",
    category: "jackets",
    image: "/api/placeholder/400/400",
    images: ["/api/placeholder/400/400", "/api/placeholder/400/400"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "All-over print unisex bomber jacket with signature X pattern",
    featured: true,
    inStock: true
  }
];

export const categories = [
  { id: 'all', name: 'All Products', count: products.length },
  { id: 't-shirts', name: 'T-Shirts', count: products.filter(p => p.category === 't-shirts').length },
  { id: 'hoodies', name: 'Hoodies', count: products.filter(p => p.category === 'hoodies').length },
  { id: 'jackets', name: 'Jackets', count: products.filter(p => p.category === 'jackets').length },
  { id: 'accessories', name: 'Accessories', count: products.filter(p => p.category === 'accessories').length }
];

export const featuredProducts = products.filter(p => p.featured);

// Mock cart functionality
export const cartStorage = {
  get: () => {
    try {
      return JSON.parse(localStorage.getItem('xversatilex-cart') || '[]');
    } catch {
      return [];
    }
  },
  set: (cart) => {
    localStorage.setItem('xversatilex-cart', JSON.stringify(cart));
  },
  add: (product, size = 'M', quantity = 1) => {
    const cart = cartStorage.get();
    const existingItem = cart.find(item => item.id === product.id && item.size === size);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({ ...product, size, quantity });
    }
    
    cartStorage.set(cart);
    return cart;
  },
  remove: (productId, size) => {
    const cart = cartStorage.get();
    const updatedCart = cart.filter(item => !(item.id === productId && item.size === size));
    cartStorage.set(updatedCart);
    return updatedCart;
  },
  clear: () => {
    cartStorage.set([]);
    return [];
  }
};