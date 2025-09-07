import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from 'lucide-react';
import { cartStorage } from '../mock/products';

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    setCartItems(cartStorage.get());
  }, []);

  const updateQuantity = (productId, size, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(productId, size);
      return;
    }

    const updatedCart = cartItems.map(item => 
      item.id === productId && item.size === size 
        ? { ...item, quantity: newQuantity }
        : item
    );
    
    setCartItems(updatedCart);
    cartStorage.set(updatedCart);
    window.dispatchEvent(new Event('storage'));
  };

  const removeItem = (productId, size) => {
    const updatedCart = cartStorage.remove(productId, size);
    setCartItems(updatedCart);
    window.dispatchEvent(new Event('storage'));
  };

  const clearCart = () => {
    const updatedCart = cartStorage.clear();
    setCartItems(updatedCart);
    window.dispatchEvent(new Event('storage'));
  };

  const getSubtotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.split(' - ')[0]);
      return total + (price * item.quantity);
    }, 0);
  };

  const subtotal = getSubtotal();
  const shipping = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white">
        <div className="container mx-auto px-4 py-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors duration-300"
          >
            <ArrowLeft size={20} />
            Back
          </button>

          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-red-500 to-purple-500 mb-6">
              <ShoppingBag size={40} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
              Your Cart is Empty
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Looks like you haven't added any items to your cart yet.
            </p>
            <button
              onClick={() => navigate('/shop')}
              className="bg-gradient-to-r from-red-500 to-purple-500 hover:from-purple-500 hover:to-red-500 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Start Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors duration-300"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
                Shopping Cart
              </h1>
              <button
                onClick={clearCart}
                className="text-gray-400 hover:text-red-500 transition-colors duration-300"
              >
                Clear Cart
              </button>
            </div>

            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 hover:border-red-500/30 transition-all duration-300"
                >
                  <div className="flex gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg cursor-pointer hover:scale-105 transition-transform duration-300"
                      onClick={() => navigate(`/product/${item.id}`)}
                    />
                    
                    <div className="flex-1">
                      <h3 
                        className="text-xl font-semibold text-white mb-2 cursor-pointer hover:text-red-400 transition-colors duration-300"
                        onClick={() => navigate(`/product/${item.id}`)}
                      >
                        {item.name}
                      </h3>
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-gray-400">Size: {item.size}</span>
                        <span className="text-lg font-bold bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
                          €{item.price}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-gray-600 rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                            className="p-2 text-gray-400 hover:text-white transition-colors duration-300"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="px-4 py-2 text-white font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                            className="p-2 text-gray-400 hover:text-white transition-colors duration-300"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        
                        <button
                          onClick={() => removeItem(item.id, item.size)}
                          className="p-2 text-gray-400 hover:text-red-500 transition-colors duration-300"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-6 border border-red-500/20 sticky top-24">
              <h2 className="text-2xl font-bold text-white mb-6 border-b border-red-500/30 pb-3">
                Order Summary
              </h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                  <span>€{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `€${shipping.toFixed(2)}`}</span>
                </div>
                {shipping === 0 && (
                  <p className="text-green-400 text-sm">
                    🎉 Free shipping on orders over €50!
                  </p>
                )}
                <div className="border-t border-gray-600 pt-4">
                  <div className="flex justify-between text-xl font-bold text-white">
                    <span>Total</span>
                    <span className="bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
                      €{total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full bg-gradient-to-r from-red-500 to-purple-500 hover:from-purple-500 hover:to-red-500 text-white py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-red-500/25 mb-4"
              >
                Proceed to Checkout
              </button>
              
              <button
                onClick={() => navigate('/shop')}
                className="w-full bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-full font-semibold transition-colors duration-300"
              >
                Continue Shopping
              </button>

              <div className="mt-6 p-4 bg-gradient-to-r from-red-500/10 to-purple-500/10 rounded-lg border border-red-500/20">
                <p className="text-sm text-gray-300">
                  <strong>Secure Checkout</strong> - Your payment information is protected with SSL encryption.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;