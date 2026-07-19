import React from 'react';
import { MessageSquare } from 'lucide-react';

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/919016289684?text=Hi%20NavGati%20Transport,%20we%20have%20a%20B2B%20commercial%20shipment%20requirement."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-2xl hover:shadow-green-500/20 transition-all duration-300 hover:scale-110 flex items-center justify-center group focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
      aria-label="Contact NavGati Transport dispatch coordinator on WhatsApp"
    >
      {/* Icon */}
      <MessageSquare className="w-6 h-6 fill-white text-[#25D366]" />

      {/* Hover tooltip */} 
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 text-xs font-extrabold tracking-wide uppercase transition-all duration-300 ease-in-out whitespace-nowrap">
        WhatsApp Desk
      </span>
    </a>
  );
};

export default WhatsAppButton;
