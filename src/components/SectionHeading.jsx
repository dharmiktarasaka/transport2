import React from 'react';

/**
 * SectionHeading Component for standardized section header styling
 * @param {Object} props
 * @param {string} [props.badge] - Optional small uppercase text above heading
 * @param {string} props.title - Main section heading
 * @param {string} [props.subtitle] - Optional description text below heading
 * @param {boolean} [props.center=true] - Whether to center-align the content
 * @param {boolean} [props.light=false] - If true, optimized for dark backgrounds (uses white text)
 */
const SectionHeading = ({
  badge,
  title,
  subtitle,
  center = true,
  light = false
}) => {
  return (
    <div className={`mb-12 max-w-3xl ${center ? 'mx-auto text-center' : 'text-left'} space-y-3`}>
      {badge && (
        <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full">
          {badge}
        </span>
      )}
      
      <h2 className={`text-3xl md:text-4xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-brand-navy'}`}>
        {title}
      </h2>
      
      {/* Decorative accent bar */}
      <div className={`h-1 w-16 rounded-full bg-brand-orange ${center ? 'mx-auto' : 'mr-auto'}`} />
      
      {subtitle && (
        <p className={`text-base md:text-lg leading-relaxed ${light ? 'text-gray-300' : 'text-gray-600'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
