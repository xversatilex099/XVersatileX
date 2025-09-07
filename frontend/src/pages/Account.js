import React, { useState } from 'react';
import { User, Package, Heart, Settings, MapPin, CreditCard, LogOut, Eye, EyeOff } from 'lucide-react';

const Account = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [showPassword, setShowPassword] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: 'Alex',
    lastName: 'Johnson',
    email: 'alex.johnson@email.com',
    phone: '+1 (555) 123-4567',
    dateOfBirth: '1995-06-15'
  });

  const tabs = [
    { id: 'profile', name: 'Profile', icon: <User size={20} /> },
    { id: 'orders', name: 'Orders', icon: <Package size={20} /> },
    { id: 'wishlist', name: 'Wishlist', icon: <Heart size={20} /> },
    { id: 'addresses', name: 'Addresses', icon: <MapPin size={20} /> },
    { id: 'payment', name: 'Payment', icon: <CreditCard size={20} /> },
    { id: 'settings', name: 'Settings', icon: <Settings size={20} /> }
  ];

  const mockOrders = [
    {
      id: '#12345',
      date: '2025-01-15',
      status: 'Delivered',
      total: '€89.98',
      items: ['Oversized Heavyweight T-shirt', 'Crop Versatile Hoodie']
    },
    {
      id: '#12344',
      date: '2025-01-10',
      status: 'Processing',
      total: '€156.97',
      items: ['Black Bomber X Jacket', 'Essential Eco X Hoodie']
    },
    {
      id: '#12343',
      date: '2025-01-05',
      status: 'Shipped',
      total: '€64.99',
      items: ['Men\'s Premium Cotton T-shirt']
    }
  ];

  const mockWishlist = [
    { id: 1, name: 'Versatile Hoodie', price: '€66.99', image: '/api/placeholder/150/150' },
    { id: 2, name: 'Short Sleeve X T-shirt', price: '€28.99', image: '/api/placeholder/150/150' },
    { id: 3, name: 'Cuffed Beanie', price: '€25.99', image: '/api/placeholder/150/150' }
  ];

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    alert('Profile updated successfully!');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'text-green-400 bg-green-400/10';
      case 'Processing': return 'text-yellow-400 bg-yellow-400/10';
      case 'Shipped': return 'text-blue-400 bg-blue-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div>
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
              Profile Information
            </h2>
            <form onSubmit={handleProfileUpdate} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white font-medium mb-2">First Name</label>
                  <input
                    type="text"
                    value={profileData.firstName}
                    onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-red-500 focus:outline-none transition-colors duration-300"
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Last Name</label>
                  <input
                    type="text"
                    value={profileData.lastName}
                    onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-red-500 focus:outline-none transition-colors duration-300"
                  />
                </div>
              </div>
              <div>
                <label className="block text-white font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-red-500 focus:outline-none transition-colors duration-300"
                />
              </div>
              <div>
                <label className="block text-white font-medium mb-2">Phone</label>
                <input
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-red-500 focus:outline-none transition-colors duration-300"
                />
              </div>
              <div>
                <label className="block text-white font-medium mb-2">Date of Birth</label>
                <input
                  type="date"
                  value={profileData.dateOfBirth}
                  onChange={(e) => setProfileData({...profileData, dateOfBirth: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-red-500 focus:outline-none transition-colors duration-300"
                />
              </div>
              <button
                type="submit"
                className="bg-gradient-to-r from-red-500 to-purple-500 hover:from-purple-500 hover:to-red-500 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
              >
                Update Profile
              </button>
            </form>
          </div>
        );

      case 'orders':
        return (
          <div>
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
              Order History
            </h2>
            <div className="space-y-6">
              {mockOrders.map((order) => (
                <div key={order.id} className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 hover:border-red-500/30 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">Order {order.id}</h3>
                      <p className="text-gray-400">Placed on {new Date(order.date).toLocaleDateString()}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                      <span className="text-xl font-bold bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
                        {order.total}
                      </span>
                    </div>
                  </div>
                  <div className="border-t border-gray-700 pt-4">
                    <p className="text-gray-400 mb-2">Items:</p>
                    <ul className="text-white">
                      {order.items.map((item, index) => (
                        <li key={index} className="mb-1">• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex gap-4 mt-4">
                    <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors duration-300">
                      View Details
                    </button>
                    <button className="px-4 py-2 bg-gradient-to-r from-red-500 to-purple-500 hover:from-purple-500 hover:to-red-500 text-white rounded-lg transition-all duration-300">
                      Reorder
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'wishlist':
        return (
          <div>
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
              Wishlist
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockWishlist.map((item) => (
                <div key={item.id} className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl overflow-hidden border border-gray-700 hover:border-red-500/50 transition-all duration-300">
                  <img src={item.image} alt={item.name} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="text-white font-semibold mb-2">{item.name}</h3>
                    <p className="text-lg font-bold bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent mb-4">
                      {item.price}
                    </p>
                    <div className="flex gap-2">
                      <button className="flex-1 bg-gradient-to-r from-red-500 to-purple-500 text-white py-2 rounded-lg font-semibold">
                        Add to Cart
                      </button>
                      <button className="px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors duration-300">
                        <Heart size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'settings':
        return (
          <div>
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
              Account Settings
            </h2>
            <div className="space-y-8">
              {/* Password */}
              <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700">
                <h3 className="text-xl font-semibold text-white mb-4">Change Password</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-300 font-medium mb-2">Current Password</label>
                    <div className="relative">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-red-500 focus:outline-none transition-colors duration-300"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                      >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-300 font-medium mb-2">New Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-red-500 focus:outline-none transition-colors duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-300 font-medium mb-2">Confirm New Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:border-red-500 focus:outline-none transition-colors duration-300"
                    />
                  </div>
                  <button className="bg-gradient-to-r from-red-500 to-purple-500 text-white px-6 py-2 rounded-lg font-semibold">
                    Update Password
                  </button>
                </div>
              </div>

              {/* Notifications */}
              <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700">
                <h3 className="text-xl font-semibold text-white mb-4">Notifications</h3>
                <div className="space-y-4">
                  {['Email notifications', 'SMS notifications', 'Marketing emails', 'Order updates'].map((item) => (
                    <label key={item} className="flex items-center justify-between cursor-pointer">
                      <span className="text-gray-300">{item}</span>
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-5 h-5 rounded border-gray-600 bg-gray-700 text-red-500 focus:ring-red-500 focus:ring-2"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Delete Account */}
              <div className="bg-gradient-to-r from-red-900/20 to-gray-900 rounded-2xl p-6 border border-red-500/20">
                <h3 className="text-xl font-semibold text-red-400 mb-4">Danger Zone</h3>
                <p className="text-gray-400 mb-4">
                  Once you delete your account, there is no going back. Please be certain.
                </p>
                <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-300">
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-16">
            <h2 className="text-2xl font-bold text-white mb-4">Coming Soon</h2>
            <p className="text-gray-400">This section is under development.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-6 border border-red-500/20 sticky top-24">
              {/* User Info */}
              <div className="text-center mb-8">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-red-500 to-purple-500 mx-auto mb-4 flex items-center justify-center">
                  <User size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  {profileData.firstName} {profileData.lastName}
                </h3>
                <p className="text-gray-400">{profileData.email}</p>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-red-500 to-purple-500 text-white'
                        : 'text-gray-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {tab.icon}
                    {tab.name}
                  </button>
                ))}
                
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all duration-300 mt-8">
                  <LogOut size={20} />
                  Sign Out
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;