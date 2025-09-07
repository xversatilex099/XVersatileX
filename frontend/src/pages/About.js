import React from 'react';
import { Star, Users, Award, Zap } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Users className="w-8 h-8" />, value: '50K+', label: 'Happy Customers' },
    { icon: <Star className="w-8 h-8" />, value: '4.9', label: 'Average Rating' },
    { icon: <Award className="w-8 h-8" />, value: '100+', label: 'Products' },
    { icon: <Zap className="w-8 h-8" />, value: '5+', label: 'Years Strong' }
  ];

  const values = [
    {
      title: 'Bold Expression',
      description: 'We believe fashion should be a statement. Every piece we create is designed to help you express your unique style.',
      gradient: 'from-red-500 to-purple-500'
    },
    {
      title: 'Premium Quality',
      description: 'We use only the finest materials and construction techniques to ensure our products stand the test of time.',
      gradient: 'from-purple-500 to-red-500'
    },
    {
      title: 'Streetwear Culture',
      description: 'Born from the streets, inspired by urban culture. We stay true to the roots of streetwear fashion.',
      gradient: 'from-red-500 to-black'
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
              About XVersatileX
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            We're more than just a clothing brand. We're a movement that celebrates individuality, 
            creativity, and the bold spirit of streetwear culture.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-red-500 to-purple-500 text-white mb-4 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:text-red-400 transition-colors duration-300">
                  {stat.value}
                </div>
                <div className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
                Our Story
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed">
                <p className="text-lg">
                  Founded with a vision to revolutionize streetwear fashion, XVersatileX emerged from the 
                  vibrant urban culture that celebrates authenticity and self-expression.
                </p>
                <p className="text-lg">
                  We started as a small collective of artists and designers who believed that clothing 
                  should be more than just fabric – it should be a canvas for creativity and a tool 
                  for personal expression.
                </p>
                <p className="text-lg">
                  Today, we continue to push boundaries, creating bold designs that resonate with the 
                  diverse community of individuals who dare to stand out and make their mark on the world.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-red-500 via-purple-600 to-black rounded-3xl p-1">
                <div className="w-full h-full bg-black rounded-3xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl font-bold bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent mb-4">
                      X
                    </div>
                    <p className="text-gray-400">Since 2019</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-500 to-red-500 bg-clip-text text-transparent">
            Our Values
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="group bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 hover:border-red-500/50 transition-all duration-300 transform hover:scale-105"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${value.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`} />
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-red-400 transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-to-r from-red-500 via-purple-600 to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
            Our Mission
          </h2>
          <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto leading-relaxed">
            To empower individuals through bold, high-quality streetwear that celebrates diversity, 
            creativity, and the fearless pursuit of self-expression. We're not just selling clothes – 
            we're building a community of trendsetters who refuse to blend in.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
            Meet The Team
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {['Creative Director', 'Head Designer', 'Brand Manager'].map((role, index) => (
              <div
                key={index}
                className="group bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 hover:border-red-500/50 transition-all duration-300"
              >
                <div className="w-24 h-24 rounded-full bg-gradient-to-r from-red-500 to-purple-500 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-red-400 transition-colors duration-300">
                  {role}
                </h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  Passionate about creating innovative streetwear designs
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;