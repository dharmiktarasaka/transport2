import React from 'react';
import SEOHead from '../components/SEOHead';
import SectionHeading from '../components/SectionHeading';

const PrivacyPolicy = () => {
  return (
    <>
      <SEOHead
        title="Privacy Policy | NavGati Transport & Logistics"
        description="Review the privacy policies and data collection guidelines for the fictional NavGati B2B transport website demo."
      />

      <section className="bg-brand-grey-light py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-brand-grey rounded-2xl p-8 shadow-sm space-y-8">
          
          <div className="border-b border-gray-200 pb-5">
            <h1 className="text-3xl font-extrabold text-brand-navy">Privacy Policy</h1>
            <p className="text-xs text-gray-500 mt-1">Last Updated: July 17, 2026</p>
          </div>

          <div className="bg-brand-orange/5 border border-brand-orange/20 rounded-xl p-4 text-xs text-brand-orange-dark leading-relaxed">
            <strong>Fictional Demo Disclaimer:</strong> NavGati Transport & Logistics is a mock commercial concept created by TARASAKA DIGITAL Solutions as an industry portfolio template. No real B2B transport records, credit card info, or personal identities are harvested or stored on this server.
          </div>

          <div className="space-y-6 text-sm text-gray-600 leading-relaxed">
            
            <div className="space-y-2">
              <h2 className="text-base font-bold text-brand-navy">1. Information We Collect</h2>
              <p>
                As a fictional demo site, the quotation form inputs are processed locally on the client's web browser for display purposes. In a real-world integration, we might gather B2B details including company name, corporate email address, contact numbers, and cargo weight to generate route schedules.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-base font-bold text-brand-navy">2. How We Use Information</h2>
              <p>
                In production, collected details would be routed to CRM endpoints (such as HubSpot or Zoho) to coordinate dispatches, confirm logistics quotes, and establish WhatsApp carrier notifications.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-base font-bold text-brand-navy">3. Information Protection</h2>
              <p>
                We do not sell B2B cargo listings or supplier data to external markets. Any real production service setup requires full TLS/SSL encryption and standard firewalls.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-base font-bold text-brand-navy">4. Contact Information</h2>
              <p>
                For questions regarding this template or to get a real commercial website designed for your logistics company, contact TARASAKA DIGITAL Solutions at: <a href="mailto:info@tarasaka.com" className="text-brand-orange hover:underline font-semibold">info@tarasaka.com</a>.
              </p>
            </div>

          </div>

        </div>
      </section>
    </>
  );
};

export default PrivacyPolicy;
