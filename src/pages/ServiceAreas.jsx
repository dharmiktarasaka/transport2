import React from 'react';
import { routesData } from '../data/websiteData';
import SEOHead from '../components/SEOHead';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import { MapPin, Info, Map, Route, Navigation } from 'lucide-react';

const ServiceAreas = () => {
  return (
    <>
      <SEOHead
        title="Transport Routes & Service Areas | NavGati Transport"
        description="View NavGati's primary road transport corridors connecting Ahmedabad to Surat, Vadodara, Mumbai, Pune, Rajasthan and Delhi NCR hubs."
      />

      {/* Header Banner Zone */}
      <section className="bg-brand-navy text-white py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20">
            Geographic Coverage
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Routes & Service Areas</h1>
          <p className="text-gray-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Our scheduled cargo fleets connect key manufacturing zones in Gujarat to major national commercial centers.
          </p>
        </div>
      </section>

      {/* CSS Map Hubs Zone */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="Trade Hub Map"
            title="Gujarat Core & National Corridor Nodes"
            subtitle="Fictional hub topology showing daily scheduled routes and transit lines."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: CSS Visual Nodes Grid */}
            <div className="lg:col-span-7 bg-brand-navy rounded-2xl p-6 sm:p-8 text-white border border-brand-navy-light shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-40 h-40 bg-brand-orange/5 rounded-full blur-3xl" />
              
              <div className="relative space-y-6">
                <div className="flex items-center space-x-2 text-brand-orange">
                  <Map className="w-5 h-5" />
                  <span className="text-xs font-extrabold uppercase tracking-wider">Scheduled B2B Hub Network</span>
                </div>

                {/* CSS Hub Diagram */}
                <div className="border border-gray-800 rounded-xl p-5 bg-black/20 space-y-8 relative">
                  
                  {/* National North Hub */}
                  <div className="flex justify-between items-center bg-white/5 border border-gray-800 rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                      <span className="text-xs font-bold uppercase">Delhi NCR Hub (North Node)</span>
                    </div>
                    <span className="text-[10px] text-gray-400">Jaipur / Rajasthan Link</span>
                  </div>

                  {/* Connecting lines */}
                  <div className="absolute top-[50px] left-[50%] bottom-[60px] w-0.5 border-l border-dashed border-gray-700 pointer-events-none" />

                  {/* Central Base Hub */}
                  <div className="flex justify-between items-center bg-brand-orange/15 border border-brand-orange/30 rounded-lg p-4 relative z-10">
                    <div className="flex items-center space-x-2">
                      <div className="w-3.5 h-3.5 rounded-full bg-brand-orange animate-ping absolute" />
                      <div className="w-3.5 h-3.5 rounded-full bg-brand-orange relative" />
                      <span className="text-sm font-black uppercase text-brand-orange-light">Ahmedabad Headquarters (Base Node)</span>
                    </div>
                    <span className="text-xs text-white font-bold bg-brand-orange/20 px-2 py-0.5 rounded">Gujarat Core</span>
                  </div>

                  {/* Gujarat Intra Corridor */}
                  <div className="grid grid-cols-3 gap-2 text-center text-[10px] text-gray-300">
                    <div className="bg-white/5 border border-gray-800 rounded p-2">
                      <strong>Morbi Hub</strong>
                      <span className="block text-gray-500 font-medium">Ceramics</span>
                    </div>
                    <div className="bg-white/5 border border-gray-800 rounded p-2">
                      <strong>Surat Hub</strong>
                      <span className="block text-gray-500 font-medium">Textiles</span>
                    </div>
                    <div className="bg-white/5 border border-gray-800 rounded p-2">
                      <strong>Vapi Hub</strong>
                      <span className="block text-gray-500 font-medium">Chemicals</span>
                    </div>
                  </div>

                  {/* National West/South Hub */}
                  <div className="flex justify-between items-center bg-white/5 border border-gray-800 rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                      <span className="text-xs font-bold uppercase">Mumbai / Pune Corridor (West Node)</span>
                    </div>
                    <span className="text-[10px] text-gray-400">JNPT Port / Chakan Auto Link</span>
                  </div>

                </div>

                <div className="flex items-start space-x-2 text-[11px] text-gray-400 leading-relaxed bg-brand-navy-dark/40 border border-gray-800 rounded p-3">
                  <Route className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <p>
                    <strong>National Trade Corridor:</strong> Daily dispatches operate across NH48 (Ahmedabad-Mumbai) and NH8 (Ahmedabad-Delhi) ensuring scheduled transit slots.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Routes details list */}
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-2xl md:text-3xl font-extrabold text-brand-navy leading-tight">
                Gujarat Industrial Transit & Pan-India Corridors
              </h2>
              
              <p className="text-gray-600 text-sm leading-relaxed">
                NavGati coordinates dedicated and partial B2B cargo logistics. We configure weekly transport plans across major manufacturing clusters.
              </p>

              {/* Disclaimer Notice - Mandatory project requirement */}
              <div className="bg-brand-orange/5 border border-brand-orange/20 rounded-xl p-5 flex items-start space-x-3 text-xs text-brand-orange-dark">
                <Info className="w-5 h-5 shrink-0 text-brand-orange mt-0.5" />
                <div className="space-y-1">
                  <span className="font-extrabold uppercase tracking-wider block">Service Constraint Notice</span>
                  <p className="leading-relaxed">
                    Service availability depends on shipment type, route, vehicle requirement, load size, and scheduling.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Routes Directory List Zone */}
      <section className="py-20 bg-brand-grey-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="Routes Index"
            title="Scheduled B2B Transport Corridors"
            subtitle="Details of our primary commercial shipment paths and industrial routes."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {routesData.map((route, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 border border-brand-grey shadow-sm hover:shadow-md transition-all duration-200 space-y-4"
              >
                <div className="flex items-center space-x-3 text-brand-navy">
                  <div className="p-2 bg-brand-navy/5 text-brand-orange rounded-lg">
                    <Navigation className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-base md:text-lg">{route.title}</h3>
                </div>
                
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                  {route.description}
                </p>

                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200/60">
                  <span className="text-[10px] font-extrabold text-brand-navy uppercase tracking-wider block mb-2">Connected Cities / Zones</span>
                  <div className="space-y-2">
                    {route.routes.map((path, pIdx) => (
                      <div key={pIdx} className="flex items-center space-x-2 text-xs font-semibold text-gray-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                        <span>{path}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Action Zone */}
      <CTASection />
    </>
  );
};

export default ServiceAreas;
