import React from 'react';
import SEOHead from '../components/SEOHead';

const TermsConditions = () => {
  return (
    <>
      <SEOHead
        title="Terms & Conditions | NavGati Transport & Logistics"
        description="Review the terms and usage guidelines for the fictional NavGati B2B transport website demo."
      />

      <section className="bg-brand-grey-light py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-brand-grey rounded-2xl p-8 shadow-sm space-y-8">
          
          <div className="border-b border-gray-200 pb-5">
            <h1 className="text-3xl font-extrabold text-brand-navy">Terms & Conditions</h1>
            <p className="text-xs text-gray-500 mt-1">Last Updated: July 17, 2026</p>
          </div>

          <div className="bg-brand-orange/5 border border-brand-orange/20 rounded-xl p-4 text-xs text-brand-orange-dark leading-relaxed">
            <strong>Fictional Demo Disclaimer:</strong> NavGati Transport & Logistics is a mock commercial concept created by TARASAKA DIGITAL Solutions as an industry portfolio template. All business lists, route timings, weight pricing, and coordination items are simulated assets.
          </div>

          <div className="space-y-6 text-sm text-gray-600 leading-relaxed">
            
            <div className="space-y-2">
              <h2 className="text-base font-bold text-brand-navy">1. Acceptance of Terms</h2>
              <p>
                By navigating this website concept, you acknowledge that it is a frontend portfolio demo designed to showcase B2B user experience configurations. No real carrier services or commercial freight contracts are formed on this page.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-base font-bold text-brand-navy">2. Carriage Limitations</h2>
              <p>
                Under fictional operating rules, transport coordination is limited to standard industrial and commercial goods across designated trade routes. We do not transport liquid chemicals, explosive cargo, or domestic relocation luggage.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-base font-bold text-brand-navy">3. Quote Estimates</h2>
              <p>
                Any quotation response or local summary output shown after submitting the form represents a mockup value. Real routes require custom coordination with the commercial fleet desk.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-base font-bold text-brand-navy">4. Template Credits</h2>
              <p>
                This website structure and code assets are owned by TARASAKA DIGITAL Solutions. To inquire about creating real production React configurations for transport agencies, visit: <a href="https://tarasaka.com" target="_blank" rel="noopener noreferrer" className="text-brand-orange hover:underline font-semibold inline-flex items-center">tarasaka.com</a>.
              </p>
            </div>

          </div>

        </div>
      </section>
    </>
  );
};

export default TermsConditions;
