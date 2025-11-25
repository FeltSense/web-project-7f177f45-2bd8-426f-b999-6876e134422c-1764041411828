import React from 'react';
import Image from 'next/image';
import { Search, Video, Users, Home } from 'lucide-react';

const Services = () => {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Premium Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience luxury real estate with our comprehensive suite of exclusive services
          </p>
        </div>
        
        {/* Bento Grid Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Featured Card 1 - Property Showcase (Large with Image) */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden group">
            <div className="relative h-64 overflow-hidden">
              <Image 
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80" 
                alt="Luxury property showcase"
                width={800}
                height={600}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-6 left-6 bg-gold-600 p-3 rounded-lg">
                <Home className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Property Showcase Carousel
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Experience properties like never before with our full-width hero presentations. High-resolution imagery, smooth transitions, and immersive displays that capture every luxurious detail of your dream home.
              </p>
            </div>
          </div>

          {/* Small Card 1 - Advanced Search (Icon Only) */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-8">
            <div className="bg-gold-50 p-3 rounded-lg w-fit mb-6">
              <Search className="w-6 h-6 text-gold-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Advanced Search Filters
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Refine your search with precision filters for location, price range, bedrooms, bathrooms, and property type to find your perfect match.
            </p>
          </div>

          {/* Small Card 2 - Agent Profiles (Icon Only) */}
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow p-8">
            <div className="bg-gold-50 p-3 rounded-lg w-fit mb-6">
              <Users className="w-6 h-6 text-gold-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Expert Agent Profiles
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Connect with our elite agents. View detailed profiles, expertise areas, client testimonials, and contact information for personalized service.
            </p>
          </div>

          {/* Featured Card 2 - Virtual Tours (Large with Image) */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden group">
            <div className="relative h-64 overflow-hidden">
              <Image 
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80" 
                alt="Virtual tour technology"
                width={800}
                height={600}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-6 left-6 bg-gold-600 p-3 rounded-lg">
                <Video className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Virtual Tour Integration
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Tour properties from anywhere in the world with our cutting-edge virtual reality technology. Interactive 3D walkthroughs, 360° views, and detailed property galleries bring every space to life.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 text-center">
          <button className="bg-gold-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gold-700 transition-colors shadow-lg hover:shadow-xl">
            Explore Our Services
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;