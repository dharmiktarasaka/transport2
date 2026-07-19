import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQAccordion = ({ faqs }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {faqs.map((faq, index) => {
        const isOpen = activeIndex === index;
        return (
          <div
            key={index}
            className="bg-white rounded-xl border border-brand-grey shadow-sm overflow-hidden transition-all duration-300 hover:border-brand-orange/30"
          >
            {/* Accordion Trigger */}
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full text-left p-5 flex items-center justify-between space-x-4 focus:outline-none focus:ring-2 focus:ring-brand-orange/50 transition-colors duration-200"
              aria-expanded={isOpen}
              aria-label={`Toggle FAQ: ${faq.question}`}
            >
              <div className="flex items-center space-x-3">
                <HelpCircle className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="font-bold text-sm sm:text-base text-brand-navy leading-snug">
                  {faq.question}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${
                  isOpen ? 'rotate-180 text-brand-orange' : ''
                }`}
              />
            </button>

            {/* Accordion Content */}
            <div
              className={`transition-all duration-300 overflow-hidden ${
                isOpen ? 'max-h-[500px] opacity-100 border-t border-gray-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="p-5 bg-gray-50/50 text-xs sm:text-sm text-gray-600 leading-relaxed space-y-2">
                {faq.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FAQAccordion;
