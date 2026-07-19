import React from 'react';
import { Link } from 'react-router-dom';
import { servicesData, industriesData, trustPoints, faqsData } from '../data/websiteData';
import SEOHead from '../components/SEOHead';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import IndustryCard from '../components/IndustryCard';
import ProcessSteps from '../components/ProcessSteps';
import FAQAccordion from '../components/FAQAccordion';
import CTASection from '../components/CTASection';
import { MapPin, Phone, ArrowRight, TrendingUp } from 'lucide-react';

const Home = () => {
  // Homepage displays 6 primary service categories
  const homeServices = servicesData.slice(0, 6);
  
  // JSON-LD LocalBusiness schema for structured SEO data
  const homeJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "NavGati Transport & Logistics",
    "image": "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80",
    "telephone": "+91-79-40000000",
    "email": "contact@navgatitransport.demo",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "102, Shivalik Corporate Park, Near Shivranjani Cross Roads, Satellite",
      "addressLocality": "Ahmedabad",
      "addressRegion": "Gujarat",
      "postalCode": "380015",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 23.0243,
      "longitude": 72.5302
    },
    "url": "https://navgatitransport.demo",
    "priceRange": "$$",
    "areaServed": [
      { "@type": "AdministrativeArea", "name": "Gujarat" },
      { "@type": "AdministrativeArea", "name": "Maharashtra" },
      { "@type": "AdministrativeArea", "name": "Delhi NCR" }
    ],
    "description": "NavGati Transport & Logistics provides professional B2B road transport, Full Truck Load (FTL), Part Load (LTL), and industrial cargo transport service in Ahmedabad and major routes across India."
  };

  const keyCities = [
    "Ahmedabad", "Gandhinagar", "Vadodara", "Surat", "Rajkot", "Bharuch", "Ankleshwar", "Vapi", "Mumbai", "Pune", "Delhi NCR"
  ];

  return (
    <>
      <SEOHead
        title="Transport Company in Ahmedabad | NavGati Transport & Logistics"
        description="NavGati Transport & Logistics coordinates full truck load, part load, industrial goods, express cargo, and commercial road-transport services across Ahmedabad, Gujarat, and major Indian cities."
        jsonLd={homeJsonLd}
      />
      
      {/* Hero Zone */}
      <Hero />

      {/* Services Overview Zone */}
      <section className="py-20 bg-brand-grey-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Our Logistics Capabilities"
            title="Commercial Road Transport Services"
            subtitle="Reliable freight solutions customized to B2B supply chains. We keep your industrial materials and retail stocks moving."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {homeServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center space-x-2 text-sm font-bold text-brand-orange hover:text-brand-orange-dark transition-all duration-200 hover:underline"
            >
              <span>Explore All Transport Solutions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us & Route Visual Zone */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Core Value Points */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full">
                NavGati Advantage
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-brand-navy">
                Streamlined Coordination for Industrial Shippers
              </h2>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                We handle the complex scheduling of fleet coordination so your commercial division can focus on manufacturing and exports.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {trustPoints.map((point) => (
                  <div key={point.title} className="space-y-2 border-l-2 border-brand-orange pl-4">
                    <h3 className="font-bold text-sm md:text-base text-brand-navy">{point.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{point.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Route Map Visual Mock */}
            <div className="lg:col-span-6 bg-brand-navy rounded-2xl p-6 sm:p-8 text-white relative shadow-xl overflow-hidden border border-brand-navy-light">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 rounded-full blur-2xl" />
              
              <div className="relative space-y-6">
                <div className="flex items-center justify-between border-b border-gray-800 pb-4">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Scheduled Corridor Analysis</span>
                  <span className="text-xs font-bold text-brand-orange flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" /> High Frequency
                  </span>
                </div>

                {/* Simulated CSS Route Map */}
                <div className="space-y-4 pt-2">
                  
                  {/* Ahmedabad -> Mumbai Corridor */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Ahmedabad Core</span>
                      <span className="text-brand-orange">⇄ Mumbai Corridor</span>
                    </div>
                    <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-brand-orange to-yellow-500 w-[92%] rounded-full" />
                    </div>
                    <p className="text-[10px] text-gray-400">Regular FTL / LTL Box Containment dispatches.</p>
                  </div>

                  {/* Morbi -> Mundra Port Corridor */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Morbi Industrial</span>
                      <span className="text-brand-orange">⇄ Mundra Port Export</span>
                    </div>
                    <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-brand-orange to-yellow-500 w-[85%] rounded-full" />
                    </div>
                    <p className="text-[10px] text-gray-400">Export Container transport matching custom deadlines.</p>
                  </div>

                  {/* Surat -> Vapi / Mumbai Corridor */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Surat / Vapi Manufacturing</span>
                      <span className="text-brand-orange">⇄ Mumbai (JNPT / Pune)</span>
                    </div>
                    <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-brand-orange to-yellow-500 w-[78%] rounded-full" />
                    </div>
                    <p className="text-[10px] text-gray-400">FMCG & chemical cargo scheduling logs.</p>
                  </div>

                </div>

                <div className="bg-white/5 border border-gray-800 rounded-lg p-4 text-[11px] text-gray-400 leading-relaxed">
                  <strong>Technical SEO Keyword Integration:</strong> NavGati coordinates with local logistics hubs in Gujarat, ensuring high-frequency dispatches for commercial transport requirements.
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* How It Works Zone */}
      <section className="py-20 bg-brand-grey-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Coordinated Workflow"
            title="Our Four-Step Dispatch Process"
            subtitle="A transparent procedure built to guarantee structured pickup schedules and direct shipping feedback."
          />

          <ProcessSteps />
        </div>
      </section>

      {/* Industries Served Zone */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="B2B Sectors We Support"
            title="Dedicated Transport for Key Industries"
            subtitle="Different material categories require specialized handling procedures. We match our trucks to your cargo vertical."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {industriesData.map((industry) => (
              <IndustryCard key={industry.id} industry={industry} />
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas and Disclaimer Zone */}
      <section className="py-20 bg-brand-navy text-white relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,101,0,0.05),transparent)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <SectionHeading
            badge="Regional Coverage"
            title="Gujarat & Interstate Transport Corridors"
            subtitle="Providing daily transit loops connecting major commercial, industrial, and port coordinates."
            light={true}
          />

          {/* Service Area Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {keyCities.map((city) => (
              <div
                key={city}
                className="bg-brand-navy-light/40 border border-gray-800 rounded-lg p-4 text-center hover:border-brand-orange/40 hover:bg-brand-navy-light transition-all duration-200"
              >
                <MapPin className="w-4 h-4 text-brand-orange mx-auto mb-2" />
                <span className="text-sm font-bold text-gray-200">{city}</span>
              </div>
            ))}
          </div>

          {/* Fictional Disclaimer Statement - Mandatory project constraint */}
          <div className="max-w-3xl mx-auto bg-brand-navy-dark border border-gray-800 rounded-xl p-6 text-center text-xs text-gray-400 space-y-2">
            <span className="text-brand-orange font-bold uppercase tracking-wider text-[10px] block">Demo Disclaimer Info</span>
            <p className="leading-relaxed">
              NavGati is a fictional Ahmedabad-based transport-company concept serving commercial routes across Gujarat and major Indian cities.
            </p>
            <p className="text-[11px] text-gray-500 leading-relaxed">
              All routes, vehicle allocations, rates, and listings on this domain are generated as a portfolio demonstration for local business design and search engine presentation patterns by TARASAKA DIGITAL Solutions.
            </p>
          </div>

        </div>
      </section>

      {/* FAQ Zone */}
      <section className="py-20 bg-brand-grey-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Common Inquiries"
            title="Frequently Asked Questions"
            subtitle="Clear answers about rates, vehicle assignments, and routing for transport coordinators."
          />

          <FAQAccordion faqs={faqsData} />
        </div>
      </section>

      {/* Action Zone */}
      <CTASection />
    </>
  );
};

export default Home;
