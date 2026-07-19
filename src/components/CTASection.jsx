import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, FileText, ArrowRight } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="bg-brand-navy relative overflow-hidden py-16 text-center">
      {/* Background Graphic Accents */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-brand-orange/5 rounded-full blur-2xl -translate-x-12 -translate-y-12" />
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-brand-orange/5 rounded-full blur-3xl translate-x-16 translate-y-16" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
        <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20">
          Get Started Today
        </span>
        
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Need a Reliable Transport Partner?
        </h2>
        
        <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          NavGati coordinates shipments safely across Gujarat, Mumbai, Pune, and Delhi NCR routes. Connect with our dispatch coordination desk for optimized commercial cargo quotes.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            to="/contact"
            className="w-full sm:w-auto px-8 py-4 bg-brand-orange hover:bg-brand-orange-dark text-white text-sm font-bold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02] flex items-center justify-center space-x-2"
          >
            <FileText className="w-4 h-4" />
            <span>Request a Free Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          {/* WhatsApp Link - Fictional Business Placeholder */}
          <a
            href="https://wa.me/919016289684?text=Hi%20NavGati,%20I%20am%20interested%20in%20your%20transport%20services."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-white/5 border border-gray-600 text-white hover:border-white text-sm font-bold rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <MessageSquare className="w-4 h-4 text-green-500 fill-green-500" />
            <span>WhatsApp Dispatch Desk</span>
          </a>
        </div>
        
        <p className="text-[10px] text-gray-500 max-w-md mx-auto pt-2">
          Service availability depends on shipment volume, container availability, route logistics, and scheduled commercial carrier schedules.
        </p>
      </div>
    </section>
  );
};

export default CTASection;
