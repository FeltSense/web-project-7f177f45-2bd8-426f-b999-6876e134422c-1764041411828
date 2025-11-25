'use client'

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const testimonials = [
    {
      id: 1,
      quote: "Luxe Estate Properties made finding our dream home effortless. Their attention to detail and understanding of luxury real estate is unmatched. We couldn't be happier with our waterfront estate.",
      name: "Victoria Ashford",
      role: "Entrepreneur & Art Collector",
      avatar: "https://i.pravatar.cc/150?img=5",
      rating: 5
    },
    {
      id: 2,
      quote: "After working with several agencies, Luxe Estate Properties stood out with their professionalism and exclusive portfolio. They found us a penthouse that exceeded every expectation.",
      name: "James Wellington",
      role: "CEO, Wellington Capital",
      avatar: "https://i.pravatar.cc/150?img=12",
      rating: 5
    },
    {
      id: 3,
      quote: "The team's expertise in high-end properties and their personalized service made our investment seamless. They truly understand the luxury market and delivered beyond our vision.",
      name: "Sophia Carmichael",
      role: "Fashion Designer & Philanthropist",
      avatar: "https://i.pravatar.cc/150?img=9",
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trusted by Discerning Clients
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover why luxury homeowners choose Luxe Estate Properties
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Navigation Buttons */}
          <button 
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-10 bg-white p-3 rounded-full shadow-lg hover:bg-gray-50 transition-all text-gray-700"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-10 bg-white p-3 rounded-full shadow-lg hover:bg-gray-50 transition-all text-gray-700"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Carousel - Split Card Layout: Avatar Left, Content Right */}
          <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid md:grid-cols-5 gap-0">
              {/* Left Side - Large Avatar */}
              <div className="md:col-span-2 bg-gradient-to-br from-amber-50 to-amber-100 flex items-center justify-center p-8 md:p-12">
                <div className="text-center">
                  <div className="relative w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                    <Image 
                      src={testimonials[activeIndex].avatar} 
                      alt={testimonials[activeIndex].name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex gap-1 justify-center mb-4">
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-7 h-7 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Side - Quote & Details */}
              <div className="md:col-span-3 p-8 md:p-12 flex flex-col justify-center">
                <Quote className="w-16 h-16 text-amber-100 mb-6" />
                
                <blockquote className="text-xl md:text-2xl text-gray-700 italic mb-8 leading-relaxed">
                  "{testimonials[activeIndex].quote}"
                </blockquote>

                <div>
                  <div className="font-bold text-gray-900 text-2xl mb-1">
                    {testimonials[activeIndex].name}
                  </div>
                  <div className="text-gray-600 text-lg">
                    {testimonials[activeIndex].role}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${index === activeIndex ? 'bg-amber-600 w-8' : 'bg-gray-300 hover:bg-gray-400'}`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* All Testimonials Grid - Desktop View */}
        <div className="hidden lg:grid grid-cols-3 gap-8 mt-20 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id}
              className={`bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all ${index === 1 ? 'transform scale-105' : ''}`}
            >
              <div className="text-center mb-6">
                <div className="relative w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-3 border-amber-100 shadow-lg">
                  <Image 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex gap-1 justify-center">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
              </div>

              <blockquote className="text-gray-700 italic text-base leading-relaxed mb-6">
                "{testimonial.quote}"
              </blockquote>

              <div className="text-center pt-4 border-t border-gray-100">
                <div className="font-bold text-gray-900 text-lg">
                  {testimonial.name}
                </div>
                <div className="text-gray-600 text-sm">
                  {testimonial.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
