import React from 'react';
import { CONTACT_INFO } from '../config/constants';

export default function Facility() {
  const highlights = [
    { num: '01', title: 'Private Consultation Suites', desc: 'Acoustically insulated evaluation rooms for confidential medical discussions and 1-on-1 physical examinations.' },
    { num: '02', title: 'Biomechanical Turf & Gym Area', desc: 'Dedicated indoor turf for functional gait analysis, athletic agility drills, and posture mechanics.' },
    { num: '03', title: 'Cold Compression & Laser Therapy', desc: 'Advanced cold compression and deep tissue infrared laser technology for rapid muscle & joint repair.' },
    { num: '04', title: 'Sanitized & Climate Controlled', desc: 'Medical-grade air filtration and continuous disinfection protocols across all Chennai & Coimbatore centers.' }
  ];

  return (
    <section id="facility" className="py-20 md:py-28 bg-white border-b border-[#E5E4DF]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <div className="max-w-2xl mb-16 space-y-3 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-studio-500 block">
            Studio Environment
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-studio-800 font-sans tracking-tight">
            Designed for Focus, Recovery & High Performance
          </h2>
          <p className="text-studio-600 text-base leading-relaxed">
            Experience physical therapy in a serene studio environment crafted to support your rehabilitation journey.
          </p>
        </div>

        {/* Feature Grid with Main Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7">
            <div className="border border-studio-200 p-2 bg-studio-50">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80"
                alt="Fix2Fit Physical Therapy Studio in Chennai"
                className="w-full h-[400px] object-cover filter contrast-[0.98]"
              />
              <div className="p-4 bg-white border-t border-studio-200 mt-2 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-studio-800">Main Rehabilitation Center</span>
                <span className="text-[11px] font-mono text-studio-500">NUNGAMBAKKAM, CHENNAI</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            {highlights.map((item) => (
              <div
                key={item.num}
                className="p-5 border border-studio-200 bg-[#FAF9F6] text-left hover:border-studio-800 transition-colors flex items-start gap-4"
              >
                <span className="text-xl font-extrabold text-studio-400 font-sans shrink-0">
                  {item.num}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-studio-800 font-sans tracking-tight">{item.title}</h4>
                  <p className="text-xs text-studio-600 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
