import React from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { Compass, ArrowRight, Truck } from 'lucide-react';

const NotFound = () => {
  return (
    <>
      <SEOHead
        title="Route Not Found | NavGati Transport & Logistics"
        description="The requested routing could not be loaded. Return to the home logistics desk to coordinate shipments."
      />

      <section className="min-h-[70vh] bg-brand-navy text-white flex items-center justify-center py-20 px-4 relative overflow-hidden">
        {/* Decorative background graphics */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-orange/5 rounded-full blur-3xl" />
        
        <div className="max-w-md w-full text-center space-y-8 relative z-10">
          
          {/* Fun 404 Transport Visual */}
          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 rounded-full bg-brand-orange/10 border-2 border-brand-orange/30 flex items-center justify-center mx-auto">
              <Compass className="w-12 h-12 text-brand-orange animate-spin" style={{ animationDuration: '6s' }} />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-brand-orange text-white text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded shadow">
              Error 404
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Lost Shipment? <br />
              <span className="text-brand-orange">Route Not Found</span>
            </h1>
            
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm mx-auto">
              The page destination you are looking for has been re-routed or does not exist in our commercial dispatch files.
            </p>
          </div>

          <div className="bg-brand-navy-light/40 border border-gray-800 rounded-lg p-4 text-[11px] text-gray-400 flex items-center justify-start gap-3 text-left">
            <Truck className="w-5 h-5 text-brand-orange shrink-0" />
            <p>
              <strong>Status Alert:</strong> All scheduled carrier runs remain online. You can navigate back to our home desk to file a new shipment request.
            </p>
          </div>

          <div className="pt-2">
            <Link
              to="/"
              className="inline-flex items-center space-x-2 px-6 py-3.5 bg-brand-orange hover:bg-brand-orange-dark text-white text-xs font-bold uppercase tracking-wider rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <span>Back to Home Desk</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>
    </>
  );
};

export default NotFound;
