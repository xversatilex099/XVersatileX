import React from 'react';
import { Instagram, Twitter, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-red-500/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="text-3xl font-bold bg-gradient-to-r from-red-500 via-purple-500 to-red-500 bg-clip-text text-transparent mb-4">
              XVersatileX
            </div>
            <p className="text-gray-400 mb-6 text-lg leading-relaxed">
              Discover stylish streetwear and quality essentials. We're dedicated to offering the best in fashion with bold designs that make a statement.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-3 bg-gradient-to-r from-red-500 to-purple-500 rounded-full text-white hover:shadow-lg hover:shadow-red-500/25 transition-all duration-300 transform hover:scale-110">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-3 bg-gradient-to-r from-purple-500 to-red-500 rounded-full text-white hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-110">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-3 bg-gradient-to-r from-red-500 to-purple-500 rounded-full text-white hover:shadow-lg hover:shadow-red-500/25 transition-all duration-300 transform hover:scale-110">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4 border-b border-red-500/30 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {['Shop All', 'T-Shirts', 'Hoodies', 'Jackets', 'Accessories'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-red-500 transition-colors duration-300 hover:translate-x-1 transform inline-block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4 border-b border-red-500/30 pb-2">
              Customer Service
            </h3>
            <ul className="space-y-3">
              {['Size Guide', 'Shipping Info', 'Returns', 'FAQ', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-purple-500 transition-colors duration-300 hover:translate-x-1 transform inline-block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-red-500/20 mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-center space-x-3 text-gray-400">
              <div className="p-2 bg-red-500/20 rounded-full">
                <Mail size={16} />
              </div>
              <span>contact@xversatilex.com</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-400">
              <div className="p-2 bg-purple-500/20 rounded-full">
                <Phone size={16} />
              </div>
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-400">
              <div className="p-2 bg-red-500/20 rounded-full">
                <MapPin size={16} />
              </div>
              <span>Worldwide Shipping</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-red-500/20">
            <p className="text-gray-500 text-sm">
              © 2025 XVersatileX. All rights reserved. Designed for streetwear enthusiasts.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-500 hover:text-red-500 text-sm transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-purple-500 text-sm transition-colors duration-300">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;