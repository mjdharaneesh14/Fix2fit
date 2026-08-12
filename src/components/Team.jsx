import React from 'react';

export default function Team({ onSelectDoctorForBooking }) {
  const fallbackImage = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80';

  const team = [
    {
      name: 'Dr. Aravind Swamy, DPT',
      role: 'Lead Physical Therapist & Clinical Director',
      specialty: 'Orthopedics & Post-Op Joint Rehab',
      exp: '14+ Yrs Experience',
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
      bio: 'Alumnus of Sri Ramachandra Medical College. Specializes in complex joint rehabilitation and sports performance.'
    },
    {
      name: 'Dr. Kavitha Rajan, MPT',
      role: 'Senior Sports Rehab Specialist',
      specialty: 'Athletic Conditioning & Ligament Care',
      exp: '11+ Yrs Experience',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
      bio: 'Former consultant for Tamil Nadu state athletics. Expert in ACL recovery, hamstring strains, and gait retraining.'
    },
    {
      name: 'Dr. Vignesh Kumar, DPT',
      role: 'Spine & Posture Clinician',
      specialty: 'IT Ergonomics & Sciatica Relief',
      exp: '9+ Yrs Experience',
      image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
      bio: 'Specializes in non-surgical spinal decompression and posture alignment for IT professionals in Chennai & Bengaluru.'
    },
    {
      name: 'Dr. Meera Sundaram, MPT',
      role: 'Performance & Fit Specialist',
      specialty: 'Biomechanical Strength Training',
      exp: '10+ Yrs Experience',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
      bio: 'Helps patients transition seamlessly from injury recovery to joint-friendly lifelong fitness and strength.'
    }
  ];

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = fallbackImage;
  };

  return (
    <section id="team" className="py-20 md:py-28 bg-[#FAF9F6] border-b border-[#E5E4DF]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16 space-y-3 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-studio-500 block">
            Clinical Practice
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-studio-800 font-sans tracking-tight">
            Our Licensed Specialists
          </h2>
          <p className="text-studio-600 text-base leading-relaxed">
            Our doctor physical therapists in Chennai & Coimbatore combine clinical research and individual attention for your recovery.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, idx) => (
            <div
              key={idx}
              className="editorial-card p-5 flex flex-col justify-between text-left group"
            >
              <div>
                <div className="border border-studio-200 p-1 bg-white mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    onError={handleImageError}
                    className="w-full h-60 object-cover object-top filter contrast-[0.98]"
                  />
                </div>

                <span className="text-[10px] font-bold uppercase tracking-widest text-studio-500 block">
                  {member.exp}
                </span>

                <h3 className="text-base font-bold text-studio-800 mt-1 font-sans tracking-tight">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-studio-500 mb-2">{member.role}</p>
                <p className="text-xs text-studio-600 leading-relaxed mb-4">{member.bio}</p>
              </div>

              <div className="pt-3 border-t border-studio-200">
                <button
                  onClick={() => onSelectDoctorForBooking(member.name)}
                  className="w-full py-2.5 bg-studio-800 text-studio-50 text-xs font-semibold uppercase tracking-wider hover:bg-studio-700 transition-colors"
                >
                  Consult Specialist
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
