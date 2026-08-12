import React, { useState } from 'react';
import ServiceModal from './ServiceModal';

export default function Services({ onSelectServiceForBooking }) {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: 'sports-rehabilitation',
      title: 'Sports Rehabilitation',
      category: 'Injury Recovery',
      description: 'Accelerate recovery from ligament tears, ankle sprains, and sports strain with targeted neuromuscular retraining.',
      fullDescription: 'Designed for athletes, runners, and active individuals across Tamil Nadu. We combine joint load management, soft tissue mobilization, and progressive agility protocols to return you to peak physical performance.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
      duration: '45 - 60 Mins',
      sessions: 'Custom plan based on injury severity',
      benefits: [
        'Pain reduction & swelling control',
        'Targeted muscle re-activation exercises',
        'Return-to-sport agility protocols',
        'Re-injury prevention strategy'
      ]
    },
    {
      id: 'postural-spine-realignment',
      title: 'Postural & Spine Realignment',
      category: 'Structural Alignment',
      description: 'Correct IT desk slouching, cervical neck stiffness, sciatica, and lumbar spinal misalignment with ergonomic care.',
      fullDescription: 'Long work hours in IT hubs like Chennai and Bengaluru lead to continuous structural strain. Our clinicians restore natural spine alignment through gentle mobilization and core endurance drills.',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
      duration: '45 Mins',
      sessions: '4 to 6 Weeks Program',
      benefits: [
        'Relief from upper back & neck tension',
        'Workstation ergonomic recommendations',
        'Scapular & core stability enhancement',
        'Spinal column mobility restoration'
      ]
    },
    {
      id: 'post-operative-care',
      title: 'Post-Operative Care',
      category: 'Clinical Rehabilitation',
      description: 'Surgeon-guided therapy following ACL reconstruction, joint replacement, or rotator cuff surgery.',
      fullDescription: 'Post-operative recovery requires medical precision. We guide you step-by-step from early gentle mobility to full weight-bearing strength in coordination with top orthopedic surgeons in South India.',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
      duration: '60 Mins',
      sessions: 'Physician protocol guided',
      benefits: [
        'Scar tissue mobilization',
        'Edema & swelling management',
        'Surgeon-approved recovery milestones',
        'Full joint mobility restoration'
      ]
    },
    {
      id: 'athletic-performance-enhancement',
      title: 'Athletic Performance Enhancement',
      category: 'Conditioning & Fit',
      description: 'Custom strength conditioning engineered to optimize biomechanical efficiency without joint strain.',
      fullDescription: 'Bridge the gap between physical therapy and high-level fitness. Our strength specialists design joint-friendly workout plans aligned with your structural movement mechanics.',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
      duration: '60 Mins',
      sessions: 'Ongoing Weekly Sessions',
      benefits: [
        'Joint-friendly strength building',
        'Biomechanical form adjustments',
        'Customized hypertrophy & endurance',
        'Agility & stamina optimization'
      ]
    }
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-[#FAF9F6] border-b border-[#E5E4DF]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16 space-y-3 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-studio-500 block">
            Specialized Care
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-studio-800 font-sans tracking-tight">
            Specialized Treatment Pathways
          </h2>
          <p className="text-studio-600 text-base leading-relaxed">
            From acute sports injury rehabilitation to desk posture correction, explore our clinical treatment offerings across Tamil Nadu.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="editorial-card p-6 flex flex-col justify-between text-left group"
            >
              <div>
                <div className="border-b border-studio-200 pb-3 mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-studio-500">
                    {service.category}
                  </span>
                </div>

                {/* Service Image */}
                <div className="border border-studio-200 p-1 bg-studio-50 mb-5">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-48 object-cover filter contrast-[0.98]"
                  />
                </div>

                <h3 className="text-xl font-bold text-studio-800 mb-2 font-sans tracking-tight">
                  {service.title}
                </h3>
                
                <p className="text-xs text-studio-600 leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="pt-4 border-t border-studio-200 flex items-center justify-between">
                <button
                  onClick={() => setSelectedService(service)}
                  className="text-xs font-bold uppercase tracking-wider text-studio-800 hover:text-studio-500 transition-colors"
                >
                  View Details —
                </button>

                <button
                  onClick={() => onSelectServiceForBooking(service.title)}
                  className="bg-studio-800 text-studio-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider hover:bg-studio-700 transition-colors"
                >
                  Request Booking
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(serviceTitle) => {
          setSelectedService(null);
          onSelectServiceForBooking(serviceTitle);
        }}
      />
    </section>
  );
}
