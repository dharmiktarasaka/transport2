import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, ArrowRight, ShieldCheck, Clock, Layers, Headphones, ChevronLeft, ChevronRight } from 'lucide-react';

const Hero = () => {
  const sliderImages = [
    {
      url: "/images/truck-highway.png",
      alt: "NavGati Logistics Commercial Truck on Indian National Highway"
    },
    {
      url: "/images/warehouse-loading.png",
      alt: "NavGati Logistics Warehouse Distribution Center and Shipping Loading Dock"
    },
    {
      url: "/images/logistics-fleet.png",
      alt: "Commercial logistics carrier trucks parked at shipping yard"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % sliderImages.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentSlide(prev => (prev - 1 + sliderImages.length) % sliderImages.length);
  };

  const handleNext = () => {
    setCurrentSlide(prev => (prev + 1) % sliderImages.length);
  };

  return (
    <section className="bg-brand-navy text-white relative overflow-hidden pt-10 pb-20">
      {/* Visual background accents */}
      <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-brand-orange/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30%] h-[30%] bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content Area */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="inline-flex items-center space-x-2 text-xs font-extrabold uppercase tracking-widest text-brand-orange bg-brand-orange/10 px-3 py-1.5 rounded-full border border-brand-orange/20">
              <span>B2B Commercial Road Transport</span>
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">
              Dependable Transport Solutions for <span className="text-brand-orange">Growing Businesses</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl">
              Fast, secure, and professional road-transport coordination for manufacturers, exporters, wholesalers, and commercial brands across Gujarat, Maharashtra, and major national trade routes.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <Link
                to="/contact"
                className="w-full sm:w-auto px-6 py-4 bg-brand-orange hover:bg-brand-orange-dark text-white text-sm font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] flex items-center justify-center space-x-2"
              >
                <span>Request a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              
              <a
                href="tel:+917940000000"
                className="w-full sm:w-auto px-6 py-4 bg-white/5 hover:bg-white/10 text-white border border-gray-600 hover:border-gray-400 text-sm font-bold rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <Phone className="w-4 h-4 text-brand-orange" />
                <span>Call Coordination Team</span>
              </a>
            </div>
            
            {/* Primary SEO target anchor */}
            <p className="text-xs text-gray-400">
              Ahmedabad's reliable B2B transport logistics company coordinating full and partial truckloads.
            </p>
          </div>

          {/* Hero Image Slider Area */}
          <div className="lg:col-span-5 relative group">
            {/* Outline Box Decoration */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-brand-orange to-brand-navy rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000" />
            
            <div className="relative rounded-2xl overflow-hidden border-2 border-brand-navy-light shadow-2xl h-80 sm:h-96 w-full">
              
              {/* Slides Container */}
              <div className="relative w-full h-full">
                {sliderImages.map((slide, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                  >
                    <img
                      src={slide.url}
                      alt={slide.alt}
                      className="w-full h-full object-cover object-center transform hover:scale-[1.02] transition-transform duration-500"
                      loading={index === 0 ? "eager" : "lazy"}
                    />
                  </div>
                ))}
              </div>

              {/* Overlay shading */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent pointer-events-none z-15" />
              
              {/* Navigation arrows (visible on hover) */}
              <button
                onClick={handlePrev}
                type="button"
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-brand-navy/60 hover:bg-brand-orange text-white p-1.5 rounded-full z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 focus:opacity-100 focus:outline-none cursor-pointer"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={handleNext}
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-brand-navy/60 hover:bg-brand-orange text-white p-1.5 rounded-full z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 focus:opacity-100 focus:outline-none cursor-pointer"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Dot Indicators */}
              <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex space-x-2 z-25">
                {sliderImages.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      index === currentSlide ? 'bg-brand-orange w-4' : 'bg-white/50 hover:bg-white'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
              
              {/* Visual Route Tag */}
              <div className="absolute bottom-4 left-4 bg-brand-navy/90 backdrop-blur border border-brand-orange/30 rounded-lg p-2.5 flex items-center space-x-2 text-white z-20">
                <div className="w-2 h-2 rounded-full bg-brand-orange animate-ping" />
                <span className="text-[11px] font-bold uppercase tracking-wider">Active Routes: Gujarat ⇄ Maharashtra ⇄ Delhi NCR</span>
              </div>
            </div>
          </div>

        </div>

        {/* Trust Strip */}
        <div className="mt-16 pt-8 border-t border-gray-800 grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
          
          {/* Trust point 1 */}
          <div className="flex items-start space-x-3">
            <Clock className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Timely Dispatch</h3>
              <p className="text-xs text-gray-400">Strict departure windows and route management.</p>
            </div>
          </div>

          {/* Trust point 2 */}
          <div className="flex items-start space-x-3">
            <ShieldCheck className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Professional Coordination</h3>
              <p className="text-xs text-gray-400">Direct booking managers and updates.</p>
            </div>
          </div>

          {/* Trust point 3 */}
          <div className="flex items-start space-x-3">
            <Layers className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Flexible Load Options</h3>
              <p className="text-xs text-gray-400">Dedicated FTL and optimized LTL slots.</p>
            </div>
          </div>

          {/* Trust point 4 */}
          <div className="flex items-start space-x-3">
            <Headphones className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Business-Focused Support</h3>
              <p className="text-xs text-gray-400">Transparent billing, records and PODs.</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
