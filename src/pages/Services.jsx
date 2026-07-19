import React, { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { servicesData } from '../data/websiteData';
import SEOHead from '../components/SEOHead';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import * as Icons from 'lucide-react';

const Services = () => {
  const { hash } = useLocation();

  // Scroll to hash-anchor element if present in URL on render
  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [hash]);

  // JSON-LD Service structured data markup
  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "numberOfItems": servicesData.length,
    "itemListElement": servicesData.map((service, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Service",
        "name": service.title,
        "description": service.description,
        "provider": {
          "@type": "LocalBusiness",
          "name": "NavGati Transport & Logistics"
        }
      }
    }))
  };

  return (
    <>
      <SEOHead
        title="B2B Commercial Transport Services | NavGati Transport"
        description="Explore our commercial road transport offerings including Full Truck Load, Part Load, Industrial goods, express cargo and warehouse support services."
        jsonLd={servicesJsonLd}
      />

      {/* Header Banner Zone */}
      <section className="bg-brand-navy text-white py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20">
            Logistics Solutions
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Our Transport Services</h1>
          <p className="text-gray-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            From single FTL container bookings to daily consolidated partial runs, we match our trucks to your trade volumes.
          </p>
        </div>
      </section>

      {/* Services Detailed List Zone */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="B2B Offerings"
            title="Complete Commercial Cargo Catalog"
            subtitle="Explore our service lines, suitability audits, and operational benefits for manufacturers and shippers."
          />

          <div className="space-y-16">
            {servicesData.map((service, index) => {
              const IconComponent = Icons[service.icon] || Icons.Truck;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={service.id}
                  id={service.id}
                  className={`scroll-mt-24 bg-brand-grey-light/50 border border-brand-grey rounded-2xl p-6 sm:p-8 hover:border-brand-orange/30 transition-all duration-300 shadow-sm ${
                    isEven ? '' : 'bg-white'
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* Icon & Title info */}
                    <div className="lg:col-span-4 space-y-4">
                      <div className="inline-flex p-3.5 bg-brand-navy text-brand-orange rounded-xl">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black text-brand-navy">
                        {service.title}
                      </h3>
                      <p className="text-xs text-gray-500 italic">
                        Category Code: NAVGATI-SVC-0{index + 1}
                      </p>
                    </div>

                    {/* Service Explanation Details */}
                    <div className="lg:col-span-8 space-y-6">
                      <div className="space-y-2">
                        <span className="text-[10px] font-extrabold text-brand-orange uppercase tracking-wider block">Service Overview</span>
                        <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                          {service.detailedDescription}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        
                        {/* Benefits list */}
                        <div className="space-y-2.5">
                          <span className="text-[10px] font-extrabold text-brand-navy uppercase tracking-wider block">Key Benefits</span>
                          <ul className="space-y-2">
                            {service.benefits.map((benefit, bIdx) => (
                              <li key={bIdx} className="flex items-start text-xs sm:text-sm text-gray-500">
                                <Icons.CheckCircle2 className="w-4.5 h-4.5 text-brand-orange shrink-0 mr-2 mt-0.5" />
                                <span>{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Suitability details */}
                        <div className="space-y-2.5">
                          <span className="text-[10px] font-extrabold text-brand-navy uppercase tracking-wider block">Suitable For</span>
                          <div className="flex flex-wrap gap-2">
                            {service.targetAudience.map((audience, aIdx) => (
                              <span
                                key={aIdx}
                                className="px-2.5 py-1.5 bg-white border border-brand-grey text-brand-navy text-[11px] font-bold rounded"
                              >
                                {audience}
                              </span>
                            ))}
                          </div>
                        </div>

                      </div>

                      {/* CTA block */}
                      <div className="pt-4 border-t border-gray-200/60 flex items-center justify-between">
                        <span className="text-xs text-gray-400">
                          * Quotations are tailored based on load sizes and routes.
                        </span>
                        
                        <Link
                          to="/contact"
                          state={{ serviceRequired: service.title }}
                          className="px-5 py-2.5 bg-brand-navy hover:bg-brand-navy-light text-white text-xs font-bold rounded shadow transition-all duration-200 inline-flex items-center space-x-1.5"
                        >
                          <span>Get Quote for {service.title.split(' ')[0]}</span>
                          <Icons.ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Action Zone */}
      <CTASection />
    </>
  );
};

export default Services;
