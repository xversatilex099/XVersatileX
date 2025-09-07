import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Create axios instance with common config
const api = axios.create({
  baseURL: API,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Generate or get session ID for cart functionality
const getSessionId = () => {
  let sessionId = localStorage.getItem('xversatilex-session-id');
  if (!sessionId) {
    sessionId = 'session-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('xversatilex-session-id', sessionId);
  }
  return sessionId;
};

// Product API
export const productAPI = {
  getAll: async (filters = {}) => {
    try {
      const params = new URLSearchParams();
      if (filters.category && filters.category !== 'all') {
        params.append('category', filters.category);
      }
      if (filters.featured !== undefined) {
        params.append('featured', filters.featured);
      }
      if (filters.limit) {
        params.append('limit', filters.limit);
      }
      if (filters.skip) {
        params.append('skip', filters.skip);
      }
      
      const response = await api.get(`/products?${params.toString()}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching product:', error);
      throw error;
    }
  },

  getCategories: async () => {
    try {
      const response = await api.get('/products/categories');
      return response.data;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  },

  getFeatured: async () => {
    try {
      const response = await api.get('/products?featured=true');
      return response.data;
    } catch (error) {
      console.error('Error fetching featured products:', error);
      throw error;
    }
  }
};

// Cart API
export const cartAPI = {
  get: async () => {
    try {
      const sessionId = getSessionId();
      const response = await api.get(`/cart/${sessionId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching cart:', error);
      throw error;
    }
  },

  add: async (productId, size = 'M', quantity = 1) => {
    try {
      const sessionId = getSessionId();
      const response = await api.post('/cart', {
        productId,
        size,
        quantity,
        sessionId
      });
      return response.data;
    } catch (error) {
      console.error('Error adding to cart:', error);
      throw error;
    }
  },

  update: async (productId, size, quantity) => {
    try {
      const sessionId = getSessionId();
      const response = await api.put(`/cart/${sessionId}/items/${productId}/${size}`, {
        quantity
      });
      return response.data;
    } catch (error) {
      console.error('Error updating cart:', error);
      throw error;
    }
  },

  remove: async (productId, size) => {
    try {
      const sessionId = getSessionId();
      const response = await api.delete(`/cart/${sessionId}/items/${productId}/${size}`);
      return response.data;
    } catch (error) {
      console.error('Error removing from cart:', error);
      throw error;
    }
  },

  clear: async () => {
    try {
      const sessionId = getSessionId();
      const response = await api.delete(`/cart/${sessionId}`);
      return response.data;
    } catch (error) {
      console.error('Error clearing cart:', error);
      throw error;
    }
  }
};

// Order API
export const orderAPI = {
  create: async (orderData) => {
    try {
      const sessionId = getSessionId();
      const response = await api.post('/orders', {
        ...orderData,
        sessionId
      });
      return response.data;
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  },

  getById: async (orderId) => {
    try {
      const response = await api.get(`/orders/${orderId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching order:', error);
      throw error;
    }
  },

  getUserOrders: async (userId, limit = 10) => {
    try {
      const response = await api.get(`/orders/user/${userId}?limit=${limit}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching user orders:', error);
      throw error;
    }
  }
};

// Utility functions for cart count management
export const cartUtils = {
  getCount: async () => {
    try {
      const cart = await cartAPI.get();
      return cart.items.reduce((total, item) => total + item.quantity, 0);
    } catch (error) {
      console.error('Error getting cart count:', error);
      return 0;
    }
  },

  // Emit custom event to update cart count in header
  updateCartCount: () => {
    window.dispatchEvent(new CustomEvent('cart-updated'));
  }
};

export default {
  productAPI,
  cartAPI,
  orderAPI,
  cartUtils
};