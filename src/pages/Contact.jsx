import React from 'react';
import { useLocation } from 'react-router-dom';
import QuoteForm from '../components/QuoteForm';
import SEOHead from '../components/SEOHead';
import SectionHeading from '../components/SectionHeading';
import { Mail, Phone, Clock, MapPin, MessageSquare, AlertCircle } from 'lucide-react';

const Contact = () => {
  const location = useLocation();
  
  // Receive potential serviceRequired from router state redirection (e.g. from service list card clicks)
  const initialService = location.state?.serviceRequired || '';

  return (
    <>
      <SEOHead
        title="Request a Quote & Contact Us | NavGati Transport"
        description="Get a free B2B road transport quotation from NavGati Transport & Logistics. Coordinate FTL, Part Load, and industrial cargo shipments."
      />

      {/* Header Banner Zone */}
      <section className="bg-brand-navy text-white py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full border border-brand-orange/20">
            Get in Touch
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">Contact & Request a Quote</h1>
          <p className="text-gray-300 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Fill out our commercial quotation form below, or reach out directly to our route coordinators.
          </p>
        </div>
      </section>

      {/* Contact Details & Form Zone */}
      <section className="py-20 bg-brand-grey-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left: Contact Info Column */}
            <div className="lg:col-span-4 space-y-8">
              
              <div className="space-y-3">
                <span className="text-xs font-extrabold text-brand-orange uppercase tracking-wider block">Logistics Coordinates</span>
                <h2 className="text-2xl font-extrabold text-brand-navy leading-tight">Ahmedabad Dispatch Hub</h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Our central route desks are available for schedule confirmations and cargo tracking support.
                </p>
              </div>

              {/* Fictional Details Box */}
              <div className="bg-white rounded-xl p-5 border border-brand-grey shadow-sm space-y-4">
                
                {/* Office */}
                <div className="flex items-start space-x-3.5">
                  <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-extrabold text-brand-navy uppercase tracking-wider block">Office </span>
                    <p className="text-xs text-gray-500 leading-relaxed">
                       Ahmedabad, Gujarat 380000
                    </p>
                  </div>
                </div>

                {/* Call */}
                <div className="flex items-start space-x-3.5">
                  <Phone className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-extrabold text-brand-navy uppercase tracking-wider block">Phone Number</span>
                    <a href="tel:++91 90162 89684" className="text-xs text-brand-orange hover:underline font-semibold block">
                      +91 90162 89684
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-3.5">
                  <Mail className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-extrabold text-brand-navy uppercase tracking-wider block">Email Address</span>
                    <a href="mailto: info.tarasaka@gmail.com" className="text-xs text-brand-navy hover:text-brand-orange font-semibold block">
                      info.tarasaka@gmail.com
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-3.5">
                  <Clock className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-extrabold text-brand-navy uppercase tracking-wider block">Business Hours</span>
                    <p className="text-xs text-gray-500 font-medium">
                      Monday – Saturday: 09:00 AM – 08:00 PM
                    </p>
                    <p className="text-[10px] text-gray-400">Closed on Sundays & National Holidays</p>
                  </div>
                </div>

              </div>

              {/* Direct Actions Buttons */}
              <div className="space-y-3">
                <a
                  href="tel:+917940000000"
                  className="w-full py-3.5 bg-brand-navy text-white text-xs font-bold rounded-lg shadow hover:bg-brand-navy-light transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <Phone className="w-4 h-4 text-brand-orange" />
                  <span>Call Route Desk</span>
                </a>

                {/* WhatsApp Link - Fictional Business Placeholder */}
                <a
                  href="https://wa.me/919016289684?text=Hi%20NavGati,%20I%20have%20a%20commercial%20shipment%20quote%20request."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-[#25D366] text-white text-xs font-bold rounded-lg shadow hover:bg-[#20ba5a] transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <MessageSquare className="w-4 h-4 fill-white text-[#25D366]" />
                  <span>Connect on WhatsApp</span>
                </a>
              </div>

              {/* Demo disclaimers widget */}
              <div className="bg-brand-orange/5 border border-brand-orange/20 rounded-xl p-5 flex items-start space-x-3 text-xs text-brand-orange-dark">
                <AlertCircle className="w-5 h-5 shrink-0 text-brand-orange mt-0.5" />
                <div className="space-y-1">
                  <span className="font-extrabold uppercase tracking-wider block">Local Demo Information</span>
                  <p className="leading-relaxed">
                    This is a fictional portfolio presentation built to showcase transport web configurations. All coordinates, emails, and phone indices above are placeholders.
                  </p>
                </div>
              </div>

            </div>

            {/* Right: Quote Form Column */}
            <div className="lg:col-span-8">
              <QuoteForm initialService={initialService} />
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
