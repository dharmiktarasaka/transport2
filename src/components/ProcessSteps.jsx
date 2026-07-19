import React from 'react';
import { processSteps } from '../data/websiteData';
import { ClipboardList, FileText, CheckSquare, Compass } from 'lucide-react';

const ProcessSteps = () => {
  // Map step index to standard icons
  const getStepIcon = (step) => {
    switch (step) {
      case 1: return <ClipboardList className="w-6 h-6" />;
      case 2: return <FileText className="w-6 h-6" />;
      case 3: return <CheckSquare className="w-6 h-6" />;
      case 4: return <Compass className="w-6 h-6" />;
      default: return <ClipboardList className="w-6 h-6" />;
    }
  };

  return (
    <div className="relative">
      {/* Connector Line (Desktop) */}
      <div className="hidden lg:block absolute top-[52px] left-[12%] right-[12%] h-0.5 bg-brand-navy/10 z-0" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
        {processSteps.map((item, index) => (
          <div key={item.step} className="text-center group">
            {/* Step Icon circle wrapper */}
            <div className="relative w-16 h-16 mx-auto mb-5">
              <div className="w-full h-full rounded-full bg-white border-2 border-brand-navy/10 text-brand-navy flex items-center justify-center shadow-md relative z-10 group-hover:border-brand-orange group-hover:text-brand-orange transition-all duration-300">
                {getStepIcon(item.step)}
              </div>
              
              {/* Step number badge */}
              <span className="absolute -top-1.5 -right-1.5 bg-brand-orange text-white text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-sm z-20">
                0{item.step}
              </span>
            </div>

            {/* Step Title & Description */}
            <div className="px-2 space-y-2">
              <h3 className="font-bold text-base md:text-lg text-brand-navy group-hover:text-brand-orange transition-colors duration-200">
                {item.title}
              </h3>
              <p className="text-xs md:text-sm text-gray-500 leading-relaxed max-w-xs mx-auto">
                {item.description}
              </p>
            </div>

            {/* Connecting arrow indicator for tablet/medium screens */}
            {index < 3 && (
              <div className="hidden md:block lg:hidden text-brand-orange/40 font-bold mt-4 animate-pulse text-lg">
                →
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProcessSteps;
