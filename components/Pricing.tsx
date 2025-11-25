'use client';

import React from 'react';
import { Check, Crown, Shield, Zap, Star, ArrowRight, Sparkles } from 'lucide-react';

const Pricing = () => {
  const features = [
    { icon: Crown, text: 'Premium luxury property listings' },
    { icon: Shield, text: 'Secure client portal & inquiries' },
    { icon: Zap, text: 'Lightning-fast performance' },
    { icon: Star, text: 'Mobile-optimized design' },
    { icon: Sparkles, text: 'Professional image galleries' },
    { icon: Check, text: 'SEO optimized for visibility' },
    { icon: Check, text: 'Contact forms & lead capture' },
    { icon: Check, text: 'Lifetime updates included' }
  ];

  const handleCheckout = () => {
    window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00';
  };

  return (
    <section className="relative py-24 px-6 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Launch Your Luxury Real Estate Website</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            One Price. Everything Included.
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get your professional estate website live in days, not months
          </p>
        </div>
        
        {/* Main Pricing Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200 relative">
            {/* Premium Badge */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg flex items-center gap-2">
                <Crown className="w-4 h-4" />
                <span>BEST VALUE FOR REAL ESTATE</span>
              </div>
            </div>

            {/* Gradient Border Top */}
            <div className="h-2 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600"></div>
            
            {/* Content */}
            <div className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Left Side - Price & Description */}
                <div className="text-center md:text-left">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Luxe Estate Pro Website
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Everything you need to showcase luxury properties and attract high-end clients
                  </p>
                  
                  {/* Price Display */}
                  <div className="mb-8">
                    <div className="flex items-baseline justify-center md:justify-start gap-3 mb-2">
                      <span className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        $29
                      </span>
                      <span className="text-2xl text-gray-600 font-medium">one-time</span>
                    </div>
                    <p className="text-gray-500 text-sm">
                      No monthly fees • No hidden costs • Pay once, own forever
                    </p>
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={handleCheckout}
                    className="w-full md:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold px-10 py-5 rounded-xl transition-all transform hover:scale-105 shadow-xl hover:shadow-2xl group"
                  >
                    <span className="text-lg">Get Your Estate Website Now</span>
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </button>
                  
                  <p className="text-center md:text-left text-sm text-gray-500 mt-4 flex items-center justify-center md:justify-start gap-2">
                    <Shield className="w-4 h-4 text-green-600" />
                    <span>Secure payment via Stripe • Instant access</span>
                  </p>
                </div>

                {/* Right Side - Features Grid */}
                <div className="bg-gray-50 rounded-2xl p-8">
                  <h4 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Star className="w-5 h-5 text-blue-600" />
                    <span>What's Included:</span>
                  </h4>
                  <div className="space-y-4">
                    {features.map((feature, index) => {
                      const Icon = feature.icon;
                      return (
                        <div key={index} className="flex items-start gap-3 group">
                          <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                            <Icon className="w-4 h-4 text-blue-600" />
                          </div>
                          <span className="text-gray-700 font-medium pt-1">{feature.text}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Bottom Trust Indicators */}
              <div className="mt-10 pt-8 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center">
                      <Check className="w-6 h-6 text-green-600" />
                    </div>
                    <p className="text-sm font-semibold text-gray-900">Instant Delivery</p>
                    <p className="text-xs text-gray-600">Setup files sent immediately</p>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                      <Zap className="w-6 h-6 text-blue-600" />
                    </div>
                    <p className="text-sm font-semibold text-gray-900">Easy Customization</p>
                    <p className="text-xs text-gray-600">No coding required</p>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center">
                      <Crown className="w-6 h-6 text-purple-600" />
                    </div>
                    <p className="text-sm font-semibold text-gray-900">Premium Quality</p>
                    <p className="text-xs text-gray-600">Built for luxury brands</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12">
          <p className="text-gray-600 text-sm">
            Join hundreds of real estate professionals using our platform • 
            <span className="font-semibold text-blue-600 ml-1">Money-back guarantee</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
