import React from 'react';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Rajesh Krishnan',
      role: 'Senior Lead Engineer (OMR, Chennai)',
      condition: 'Cervical Spine & Neck Strain',
      rating: '5.0 / 5.0',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      text: 'Years of long 10-hour coding shifts on OMR left me with severe cervical neck stiffness and frequent migraines. Within 3 weeks of postural correction and manual therapy at Fix2Fit Chennai, my neck strain was completely gone.'
    },
    {
      name: 'Ananya Ramesh',
      role: 'State Badminton Athlete (Coimbatore)',
      condition: 'Post-ACL Surgery Rehab',
      rating: '5.0 / 5.0',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      text: 'After my ACL reconstruction surgery, I worried if I could return to competitive badminton. Dr. Aravind and Dr. Kavitha designed a precise 5-month return-to-sport protocol that got me back on court with zero fear.'
    },
    {
      name: 'S. Subramanian',
      role: 'Retired Officer (Nungambakkam)',
      condition: 'Total Knee Replacement Care',
      rating: '5.0 / 5.0',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
      text: 'The clinical patience and care at Fix2Fit Nungambakkam are outstanding. Their manual joint therapy gave me back the mobility to walk comfortably around Marina Beach every morning.'
    }
  ];

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white border-b border-[#E5E4DF]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <div className="max-w-2xl mb-16 space-y-3 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-studio-500 block">
            Patient Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-studio-800 font-sans tracking-tight">
            Client Recovery Outcomes
          </h2>
          <p className="text-studio-600 text-base leading-relaxed">
            Read authentic experiences from patients across Tamil Nadu who restored movement and eliminated pain through our therapy plans.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="editorial-card p-8 flex flex-col justify-between text-left"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-studio-200 pb-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-studio-500">
                    {rev.condition}
                  </span>
                  <span className="text-xs font-mono font-bold text-studio-800">
                    {rev.rating}
                  </span>
                </div>

                <p className="text-studio-700 text-xs leading-relaxed italic">
                  "{rev.text}"
                </p>
              </div>

              {/* Patient Author Meta */}
              <div className="pt-6 border-t border-studio-200 flex items-center gap-4 mt-6">
                <img
                  src={rev.avatar}
                  alt={rev.name}
                  className="w-10 h-10 object-cover border border-studio-300 filter contrast-[0.98]"
                />
                <div>
                  <h4 className="text-xs font-bold text-studio-800 font-sans tracking-wide">{rev.name}</h4>
                  <p className="text-[11px] text-studio-500">{rev.role}</p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
