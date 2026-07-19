import React from 'react';
import * as Icons from 'lucide-react';

const IndustryCard = ({ industry }) => {
  const { name, description, icon } = industry;
  
  // Resolve Lucide icon dynamically
  const IconComponent = Icons[icon] || Icons.Cpu;

  return (
    <div className="bg-white rounded-lg p-5 border border-brand-grey shadow-sm hover:shadow-md transition-all duration-300 flex items-start space-x-4 group hover:border-brand-orange/30">
      <div className="p-3 bg-brand-navy/5 text-brand-navy rounded-lg group-hover:bg-brand-orange/10 group-hover:text-brand-orange transition-all duration-300 shrink-0">
        <IconComponent className="w-5 h-5 transition-transform duration-300 group-hover:rotate-6" />
      </div>
      <div className="space-y-1">
        <h4 className="font-bold text-brand-navy text-sm sm:text-base group-hover:text-brand-orange transition-colors duration-200">
          {name}
        </h4>
        <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default IndustryCard;
