import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const ServiceCard = ({ service }) => {
  const { id, title, description, icon, benefits } = service;
  
  // Resolve Lucide icon dynamically
  const IconComponent = Icons[icon] || Icons.Truck;

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-brand-grey-dark transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 flex flex-col justify-between group">
      <div>
        {/* Icon & Title */}
        <div className="flex items-center space-x-4 mb-4">
          <div className="p-3.5 bg-brand-navy/5 text-brand-orange rounded-xl group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
            <IconComponent className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
          </div>
          <h3 className="text-lg font-bold text-brand-navy group-hover:text-brand-orange transition-colors duration-200">
            {title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-5 leading-relaxed">
          {description}
        </p>

        {/* Key bullet benefits (truncated context for clean B2B look) */}
        {benefits && (
          <ul className="space-y-2 mb-6">
            {benefits.slice(0, 2).map((benefit, index) => (
              <li key={index} className="flex items-start text-xs text-gray-500">
                <Icons.Check className="w-4 h-4 text-brand-orange shrink-0 mr-1.5 mt-0.5" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* CTA link to detailed services segment */}
      <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
        <Link
          to={`/services#${id}`}
          className="text-xs font-bold text-brand-navy group-hover:text-brand-orange transition-colors duration-200 inline-flex items-center space-x-1"
        >
          <span>Learn Details</span>
          <Icons.ChevronRight className="w-3.5 h-3.5" />
        </Link>
        
        <Link
          to="/contact"
          state={{ serviceType: title }}
          className="text-[11px] font-semibold text-brand-orange hover:underline"
        >
          Get Quote
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;
