import React from 'react';
import SEOHead from '../components/SEOHead';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import { Target, Users, Shield, Compass, Landmark, Briefcase } from 'lucide-react';

const About = () => {
  const values = [
    {
      title: "Targeted B2B Logistics",
      description: "Dedicated coordination workflows engineered for manufacturers, wholesale exporters, and textile/pharma companies, not consumer luggage shifting.",
      icon: <Briefcase className="w-6 h-6 text-brand-orange" />
    },
    {
      title: "Timely Coordination Desk",
      description: "Direct status tracking and route coordination updates to prevent production assembly shutdowns or export vessel dispatch delays.",
      icon: <Target className="w-6 h-6 text-brand-orange" />
    },
    {
      title: "Committed Safety Systems",
      description: "Consignment care through secure load tie-downs, trained highway drivers, and clear packaging checklist guidelines.",
      icon: <Shield className="w-6 h-6 text-brand-orange" />
    },
    {
      title: "Transparent Route Pricing",
      description: "Clear FTL/LTL quotation calculations before dispatch with no hidden entry tax, loading-dock extras, or handling additions.",
      icon: <Compass className="w-6 h-6 text-brand-orange" />
    }
  ];

  return (
    <>
      <SEOHead
        title="About Our Transport Company | NavGati Transport & Logistics"
        description="Learn more about NavGati Transport & Logistics, a professional Ahmedabad-based road-transport concept serving commercial trade corridors across Gujarat, Maharashtra, and North India."
      />

      {/* Header Banner Zone */}
      <section className="bg-brand-navy text-white py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand-orange/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20">
            Who We Are
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">About NavGati Transport</h1>
          <p className="text-gray-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Reliable Transport. Smarter Deliveries. Ahmedabad's commercial logistics template design.
          </p>
        </div>
      </section>

      {/* Main Core Detail Zone */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Image/Visual */}
            <div className="lg:col-span-5 relative group">
              <div className="absolute -inset-1 bg-brand-orange/20 rounded-xl blur opacity-25" />
              <div className="relative rounded-xl overflow-hidden border border-brand-grey shadow-lg">
                <img
                  src="/images/logistics-fleet.png"
                  alt="NavGati Logistics Warehouse Operations Team"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-brand-navy/10 pointer-events-none" />
              </div>
            </div>

            {/* Right Column: Introduction content */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl md:text-3xl font-extrabold text-brand-navy">
                B2B Logistics Services Built Around Coordination and Integrity
              </h2>
              
              <div className="space-y-4 text-sm md:text-base text-gray-600 leading-relaxed">
                <p>
                  NavGati Transport & Logistics is a fictional Ahmedabad-based transport company concept providing commercial road-transport and logistics services across Gujarat and major Indian cities.
                </p>
                <p>
                  Our operational core focuses entirely on B2B logistics. We coordinate direct Full Truck Load (FTL) dispatches and consolidated Part Load (LTL) schedules for manufacturing units, engineering workshops, chemical industries, pharmaceutical laboratories, and clothing hubs.
                </p>
                <p>
                  By optimizing route selections and establishing direct client coordination channels, we seek to replace logistics confusion with systematic, scheduled freight transit.
                </p>
              </div>

              {/* Mission Statement Block */}
              <div className="bg-brand-grey-light rounded-xl p-5 border border-brand-grey space-y-2">
                <h3 className="text-sm font-extrabold text-brand-navy uppercase tracking-wider flex items-center gap-2">
                  <Landmark className="w-4 h-4 text-brand-orange" />
                  Our Core Mission
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  To provide business owners, manufacturers, and trade exporters with high-reliability highway logistics scheduling, direct coordination feedback, and transparent billing systems.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Core Values Zone */}
      <section className="py-20 bg-brand-grey-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <SectionHeading
            badge="Our Approach"
            title="Operational Focus Areas"
            subtitle="How we manage freight coordination to ensure high safety standards and minimal route delays."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((val) => (
              <div
                key={val.title}
                className="bg-white rounded-xl p-6 border border-brand-grey shadow-sm hover:shadow-md transition-all duration-200 space-y-3"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 bg-brand-navy/5 rounded-lg">
                    {val.icon}
                  </div>
                  <h3 className="font-extrabold text-base text-brand-navy">{val.title}</h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed pl-1">
                  {val.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Target Audiences Summary Zone */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <SectionHeading
            badge="Target Customers"
            title="Designed for B2B Commercial Requirements"
            subtitle="We coordinate logistics networks specifically for wholesale suppliers and bulk shippers."
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
            {[
              "Textile Mills & Garment Units",
              "Pharmaceutical Formulations",
              "Engineering & Machinery Castings",
              "Food Processing Plants",
              "Wholesalers & Distributors",
              "Import-Export Enterprises",
              "E-Commerce Fulfillment Centers",
              "Industrial Chemical Suppliers"
            ].map((industry, idx) => (
              <div key={idx} className="bg-brand-grey-light rounded border border-brand-grey p-3 flex items-center space-x-2 text-xs font-semibold text-brand-navy">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                <span>{industry}</span>
              </div>
            ))}
          </div>

          <div className="bg-brand-orange/5 border border-brand-orange/20 rounded-xl p-6 text-xs text-brand-orange-dark text-left space-y-1 leading-relaxed">
            <h4 className="font-extrabold text-sm text-brand-navy uppercase tracking-wider mb-1">Commercial Coordination Notice</h4>
            <p>
              NavGati focuses exclusively on B2B commercial logistics routes. We do not support home luggage shifting, residential moving, single furniture parcels, or dangerous hazardous materials requiring pressurized chemical container fleets.
            </p>
          </div>
        </div>
      </section>

      {/* Final Action Zone */}
      <CTASection />
    </>
  );
};

export default About;
