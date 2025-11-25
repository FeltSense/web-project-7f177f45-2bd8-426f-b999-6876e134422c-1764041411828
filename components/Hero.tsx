import React from 'react';
import Link from 'next/link';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const Hero = () => {
  return (
    <section className="bg-gray-50 pt-32 pb-20 lg:pt-40 lg:pb-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text Content */}
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 bg-yellow-50 text-yellow-700 px-4 py-2 rounded-full text-sm font-semibold mb-8">
              <span className="flex h-2 w-2 rounded-full bg-yellow-600"></span>
              Exclusive Luxury Properties
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Discover Your Dream Estate
            </h1>
            
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Experience unparalleled luxury living with our curated collection of premium properties in the most prestigious locations.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link 
                href="#properties" 
                className="bg-yellow-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-yellow-700 transition-colors flex items-center justify-center gap-2"
              >
                View Properties
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link 
                href="#contact" 
                className="bg-white text-gray-700 border border-gray-200 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center"
              >
                Schedule Viewing
              </Link>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Licensed Agents</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Premium Service</span>
              </div>
            </div>
          </div>
          
          {/* Image Card */}
          <div className="lg:w-1/2 w-full">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-yellow-100 to-amber-100 rounded-2xl transform rotate-2 opacity-70"></div>
              <div className="relative rounded-xl shadow-2xl w-full aspect-[4/3] border border-white/50 overflow-hidden">
                <Image 
                  src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200" 
                  alt="Luxury Estate Property" 
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100 max-w-xs hidden md:block">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">$50M+</p>
                    <p className="text-xs text-gray-500">Properties Sold</p>
                  </div>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-yellow-600 w-[95%] h-full rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
