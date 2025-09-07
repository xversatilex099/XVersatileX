import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Instagram, Twitter, Facebook } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email Us',
      details: 'contact@xversatilex.com',
      description: 'Send us an email anytime'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Call Us',
      details: '+1 (555) 123-4567',
      description: 'Mon-Fri from 8am to 5pm'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Visit Us',
      details: 'Worldwide Shipping',
      description: 'We ship globally'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Response Time',
      details: '24 Hours',
      description: 'Average response time'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-red-500 via-purple-600 to-black overflow-hidden">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-white via-red-300 to-white bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Have questions about our streetwear collection? We're here to help you find your perfect style.
          </p>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="group text-center p-8 rounded-2xl bg-gradient-to-b from-gray-800/50 to-gray-900/50 border border-red-500/20 hover:border-purple-500/40 transition-all duration-300 transform hover:scale-105"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-red-500 to-purple-500 text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                  {info.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-red-400 transition-colors duration-300">
                  {info.title}
                </h3>
                <p className="text-lg font-medium text-red-400 mb-2">
                  {info.details}
                </p>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {info.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
                Send us a Message
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white font-medium mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-red-500 focus:outline-none transition-colors duration-300"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-white font-medium mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-red-500 focus:outline-none transition-colors duration-300"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-red-500 focus:outline-none transition-colors duration-300"
                    placeholder="What's this about?"
                  />
                </div>
                
                <div>
                  <label className="block text-white font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-red-500 focus:outline-none transition-colors duration-300 resize-none"
                    placeholder="Tell us how we can help you..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="group w-full bg-gradient-to-r from-red-500 to-purple-500 hover:from-purple-500 hover:to-red-500 text-white py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-red-500/25"
                >
                  Send Message
                  <Send className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </form>
            </div>

            {/* Additional Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-8 bg-gradient-to-r from-purple-500 to-red-500 bg-clip-text text-transparent">
                  Let's Connect
                </h2>
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  We love hearing from our community! Whether you have questions about our products, 
                  need styling advice, or want to share your XVersatileX look, we're here for you.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Follow us on social media for the latest drops, style inspiration, and exclusive behind-the-scenes content.
                </p>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-6">
                  Follow Our Journey
                </h3>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="group p-4 bg-gradient-to-r from-red-500 to-purple-500 rounded-full text-white hover:shadow-lg hover:shadow-red-500/25 transition-all duration-300 transform hover:scale-110"
                  >
                    <Instagram size={24} />
                  </a>
                  <a
                    href="#"
                    className="group p-4 bg-gradient-to-r from-purple-500 to-red-500 rounded-full text-white hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-110"
                  >
                    <Twitter size={24} />
                  </a>
                  <a
                    href="#"
                    className="group p-4 bg-gradient-to-r from-red-500 to-purple-500 rounded-full text-white hover:shadow-lg hover:shadow-red-500/25 transition-all duration-300 transform hover:scale-110"
                  >
                    <Facebook size={24} />
                  </a>
                </div>
              </div>

              {/* FAQ Preview */}
              <div className="bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-6 border border-red-500/20">
                <h3 className="text-xl font-bold text-white mb-4">
                  Common Questions
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-red-400 font-medium mb-2">
                      What's your return policy?
                    </h4>
                    <p className="text-gray-400 text-sm">
                      We offer 30-day returns on all unworn items with original tags.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-purple-400 font-medium mb-2">
                      How long does shipping take?
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Standard shipping takes 3-7 business days, express shipping 1-3 days.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-red-400 font-medium mb-2">
                      Do you offer size exchanges?
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Yes! We offer free size exchanges within 30 days of purchase.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gradient-to-r from-red-500 via-purple-600 to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Stay Updated
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for exclusive drops, style tips, and special offers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:border-white/40"
            />
            <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors duration-300">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;