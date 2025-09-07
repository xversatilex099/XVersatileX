import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Star, Zap, Shield, Truck } from 'lucide-react';
import { featuredProducts, cartStorage } from '../mock/products';

const Home = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      title: "UNLEASH YOUR STREET STYLE",
      subtitle: "Bold. Versatile. Unforgettable.",
      cta: "Shop Collection",
      bgGradient: "from-red-500 via-red-600 to-black",
      image: "https://customer-assets.emergentagent.com/job_fashion-pulse-6/artifacts/7amcu6dh_dentontyler_change_the_color_scheme_of_this_X_6505c2e0-8f56-40d2-a006-985daa16ec0f.png"
    },
    {
      title: "PREMIUM STREETWEAR",
      subtitle: "Quality meets attitude in every piece.",
      cta: "Explore Now",
      bgGradient: "from-red-600 via-black to-red-500",
      image: "https://customer-assets.emergentagent.com/job_fashion-pulse-6/artifacts/axrlkjbd_dentontyler_create_me_a_beautiful_animated_woman_This_woman_is__58917333-439d-4f5b-8718-58dd3e81194b.png"
    },
    {
      title: "DEFINE YOUR VERSATILITY",
      subtitle: "Where fashion meets rebellion.",
      cta: "Discover More",
      bgGradient: "from-black via-red-500 to-red-700",
      image: "https://customer-assets.emergentagent.com/job_fashion-pulse-6/artifacts/u8jcx8v0_ED7AADE8-A33A-4588-A8B8-222F6B4FF8C4.png"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Bold Designs",
      description: "Eye-catching streetwear that makes a statement"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Premium Quality",
      description: "High-quality materials built to last"
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Fast Shipping",
      description: "Quick delivery worldwide to your doorstep"
    }
  ];

  const addToCart = (product) => {
    cartStorage.add(product);
    // Trigger a custom event to update cart count
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${heroSlides[currentSlide].bgGradient} transition-all duration-1000`}>
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        {/* Hero Image Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <img 
            src={heroSlides[currentSlide].image} 
            alt="XVersatileX Brand" 
            className="max-w-md max-h-md object-contain filter brightness-150 contrast-125"
          />
        </div>
        
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div className="max-w-4xl">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-red-400 to-red-300 bg-clip-text text-transparent animate-pulse">
                {heroSlides[currentSlide].title.split(' ').map((word, index) => (
                  <span key={index} className="inline-block mr-4 transform hover:scale-110 transition-transform duration-300">
                    {word}
                  </span>
                ))}
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 font-light">
              {heroSlides[currentSlide].subtitle}
            </p>
            
            <button
              onClick={() => navigate('/shop')}
              className="group bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/25"
            >
              {heroSlides[currentSlide].cta}
              <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-gradient-to-r from-red-500 to-purple-500 scale-125' 
                  : 'bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
            Why Choose XVersatileX
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group text-center p-8 rounded-2xl bg-gradient-to-b from-gray-800/50 to-gray-900/50 border border-red-500/20 hover:border-purple-500/40 transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-red-500/10"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-red-500 to-red-600 text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-red-400 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-red-600 to-red-500 bg-clip-text text-transparent">
              Featured Collection
            </h2>
            <p className="text-xl text-gray-400">
              Discover our most popular streetwear pieces
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl overflow-hidden border border-gray-700 hover:border-red-500/50 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/20"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => addToCart(product)}
                      className="absolute bottom-4 left-4 right-4 bg-gradient-to-r from-red-500 to-red-600 text-white py-2 rounded-full font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-red-400 transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-3">
                    {product.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
                      €{product.price}
                    </span>
                    <button
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="text-gray-400 hover:text-white transition-colors duration-300"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => navigate('/shop')}
              className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-red-500/25"
            >
              View All Products
              <ArrowRight className="inline-block ml-2 w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-500 via-red-600 to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Ready to Stand Out?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Join thousands of style enthusiasts who trust XVersatileX for their streetwear needs.
          </p>
          <button
            onClick={() => navigate('/shop')}
            className="bg-white text-black px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
          >
            Start Shopping Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;