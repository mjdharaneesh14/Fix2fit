import React from 'react';

export default function About({ onOpenBooking }) {
  const pillars = [
    {
      num: '01',
      title: 'Precision Evaluation',
      desc: 'Comprehensive biomechanical screenings to diagnose root causes rather than temporary symptoms.'
    },
    {
      num: '02',
      title: 'Dedicated 1-on-1 Sessions',
      desc: 'Full 45 to 60 minute appointments directly with licensed doctor physical therapists.'
    },
    {
      num: '03',
      title: 'Active Recovery Modalities',
      desc: 'Integrating targeted manual therapy, soft tissue release, and functional strength retraining.'
    },
    {
      num: '04',
      title: 'Long-Term Independence',
      desc: 'Equipping you with ergonomic posture plans and home movement protocols for lasting health.'
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white border-b border-[#E5E4DF]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <div className="max-w-2xl mb-16 space-y-3 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-studio-500 block">
            Our Philosophy
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-studio-800 font-sans tracking-tight">
            A Holistic Approach to Movement & Recovery
          </h2>
          <p className="text-studio-600 text-base leading-relaxed">
            We move away from cookie-cutter exercises. Our clinicians craft individual rehabilitation pathways tailored to your body's structural alignment.
          </p>
        </div>

        {/* 2-Column Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          <div className="lg:col-span-6">
            <div className="border border-studio-200 p-2 bg-studio-50">
              <img
                src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=1000&q=80"
                alt="Fix2Fit Physical Therapy Studio Environment"
                className="w-full h-[380px] object-cover filter contrast-[0.98]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-studio-500">
              Clinical Standards
            </span>
            <h3 className="text-2xl font-bold text-studio-800 font-sans tracking-tight">
              Restoring Structural Function & Movement Confidence
            </h3>
            <p className="text-studio-600 text-sm leading-relaxed">
              Whether you are recovering from joint surgery, managing desk-related spine tension, or optimizing athletic conditioning, Fix2Fit offers a focused clinical environment.
            </p>

            <ul className="space-y-3 pt-2 text-xs uppercase tracking-wider font-semibold text-studio-700">
              <li className="flex items-center gap-3">
                <span className="text-studio-400 font-bold">—</span>
                <span>Full functional movement & joint mobility screening on day one</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-studio-400 font-bold">—</span>
                <span>Targeted manual joint mobilization and soft tissue release</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-studio-400 font-bold">—</span>
                <span>Progressive resistance & core stabilization programming</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-studio-400 font-bold">—</span>
                <span>Direct physician & surgeon protocol coordination</span>
              </li>
            </ul>

            <div className="pt-4">
              <button
                onClick={onOpenBooking}
                className="bg-studio-800 text-studio-50 px-6 py-3.5 text-xs font-semibold uppercase tracking-widest hover:bg-studio-700 transition-colors"
              >
                Schedule Assessment
              </button>
            </div>
          </div>

        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.num}
              className="p-6 border border-studio-200 bg-[#FAF9F6] text-left hover:border-studio-800 transition-colors"
            >
              <span className="block text-2xl font-extrabold text-studio-400 font-sans mb-3">
                {pillar.num}
              </span>
              <h4 className="text-base font-bold text-studio-800 mb-2 font-sans uppercase tracking-tight">
                {pillar.title}
              </h4>
              <p className="text-xs text-studio-600 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
