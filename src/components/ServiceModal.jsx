import React from 'react';

export default function ServiceModal({ service, onClose, onBookService }) {
  if (!service) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-studio-900/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-studio-200 p-6 sm:p-8 space-y-6 text-left relative shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Row */}
        <div className="border-b border-studio-200 pb-4">
          <span className="text-[11px] font-bold uppercase tracking-widest text-studio-500 block mb-1">
            Specialized Treatment Protocol — Chennai Studio
          </span>
          <h3 className="text-2xl font-extrabold text-studio-800 font-sans tracking-tight">
            {service.title}
          </h3>
        </div>

        {/* Hero Image */}
        <div className="border border-studio-200 p-1 bg-studio-50">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-48 sm:h-56 object-cover filter contrast-[0.98]"
          />
        </div>

        {/* Body Text */}
        <p className="text-studio-600 text-sm leading-relaxed">
          {service.fullDescription || service.description}
        </p>

        {/* Key Benefits */}
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-studio-800 block mb-3">
            Expected Outcomes & Benefits
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {service.benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs uppercase tracking-wider font-semibold text-studio-700 bg-studio-50 p-3 border border-studio-200">
                <span className="text-studio-400 font-bold">—</span>
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Metadata Grid */}
        <div className="grid grid-cols-2 gap-4 p-4 border border-studio-200 bg-studio-50">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-studio-500 block">Session Duration</span>
            <span className="text-xs font-bold text-studio-800">{service.duration || '45 - 60 Mins'}</span>
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-studio-500 block">Recommended Pathway</span>
            <span className="text-xs font-bold text-studio-800">{service.sessions || '4 - 8 Weeks Plan'}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={() => {
              onClose();
              onBookService(service.title);
            }}
            className="w-full sm:flex-1 bg-studio-800 text-studio-50 py-3.5 text-xs font-semibold uppercase tracking-widest hover:bg-studio-700 transition-colors"
          >
            Request Treatment Booking
          </button>
          
          <button
            onClick={onClose}
            className="w-full sm:w-auto border border-studio-300 text-studio-700 px-6 py-3.5 text-xs font-semibold uppercase tracking-widest hover:bg-studio-100 transition-colors"
          >
            Return
          </button>
        </div>

      </div>
    </div>
  );
}
