import React from 'react';
import { CONTACT_INFO } from '../config/constants';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-studio-800 text-studio-200 pt-16 pb-12 border-t border-studio-900 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-studio-700">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <a href="#home" className="flex flex-col group">
              <span className="text-xl font-bold tracking-tight text-white font-sans uppercase">
                Fix2Fit
              </span>
              <span className="text-[10px] tracking-widest uppercase font-semibold text-studio-400 -mt-0.5">
                Physical Therapy & Performance
              </span>
            </a>

            <p className="text-studio-300 text-xs leading-relaxed max-w-sm">
              Empowering individuals through evidence-based physical therapy, orthopedic rehabilitation, and personalized fitness conditioning.
            </p>

            <div className="pt-2 text-xs font-mono text-studio-400 space-y-1">
              <p>Direct Desk: {CONTACT_INFO.phoneDisplay}</p>
              <a 
                href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block text-xs font-semibold uppercase tracking-wider text-studio-200 hover:text-white border-b border-studio-400 pb-0.5 mt-1"
              >
                Chat on WhatsApp —
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white font-sans">Navigation</h4>
            <ul className="space-y-2 text-xs">
              {['Home', 'About', 'Services', 'Facility', 'Team', 'Testimonials'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase().replace(/\s+/g, '')}`} 
                    className="text-studio-300 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Treatments */}
          <div className="lg:col-span-3 space-y-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white font-sans">Specialized Care</h4>
            <ul className="space-y-2 text-xs">
              {[
                'Sports Injury Rehab',
                'Posture & Spine Alignment',
                'Post-Surgical Joint Care',
                'Personalized Fit Coaching',
                'Chronic Pain Management'
              ].map((item) => (
                <li key={item}>
                  <a href="#services" className="text-studio-300 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Studio Address & Hours */}
          <div className="lg:col-span-3 space-y-3 text-left">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white font-sans">Studio Location</h4>
            <div className="space-y-2 text-xs text-studio-300">
              <p>{CONTACT_INFO.address}</p>
              <p>Phone: <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-white transition-colors">{CONTACT_INFO.phoneDisplay}</a></p>
              <p>Email: <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors">{CONTACT_INFO.email}</a></p>
              
              <div className="pt-2 text-[11px] text-studio-400">
                <p className="text-white font-semibold">{CONTACT_INFO.hours.weekdays}</p>
                <p>{CONTACT_INFO.hours.weekend}</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-wider text-studio-400">
          <p>© {new Date().getFullYear()} Fix2Fit Physical Therapy & Performance Studio.</p>
          
          <div className="flex items-center gap-6">
            <a href="#home" className="hover:text-white transition-colors">Privacy</a>
            <a href="#home" className="hover:text-white transition-colors">Terms</a>
            <button
              onClick={scrollToTop}
              className="hover:text-white transition-colors border-b border-studio-400 pb-0.5"
            >
              Top ↑
            </button>
          </div>
        </div>

      </div>

      {/* Sleek Zero-Icon WhatsApp Floating Action Badge */}
      <a
        href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-studio-800 text-studio-50 px-4 py-3 border border-studio-600 text-xs font-bold uppercase tracking-widest shadow-2xl hover:bg-studio-700 hover:border-studio-400 transition-all duration-200"
        title="Chat on WhatsApp"
      >
        WhatsApp Support —
      </a>
    </footer>
  );
}
