import React, { useState, useEffect } from 'react';
import { CONTACT_INFO } from '../config/constants';

export default function Navbar({ onOpenBooking }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Facility', href: '#facility' },
    { name: 'Team', href: '#team' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
      isScrolled 
        ? 'bg-[#FAF9F6]/95 backdrop-blur-md py-4 border-b border-[#E5E4DF]' 
        : 'bg-[#FAF9F6] py-6 border-b border-[#E5E4DF]'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Editorial Typography Brand Logo */}
          <a href="#home" className="flex flex-col group">
            <span className="text-xl font-bold tracking-tight text-studio-800 font-sans uppercase">
              Fix2Fit
            </span>
            <span className="text-[10px] tracking-widest uppercase font-semibold text-studio-500 -mt-0.5">
              Physical Therapy & Performance
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-semibold uppercase tracking-wider text-studio-800 hover:text-studio-500 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-studio-800 hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Contact Phone & CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <a 
              href={`tel:${CONTACT_INFO.phone}`}
              className="text-xs font-semibold uppercase tracking-wider text-studio-600 hover:text-studio-800 transition-colors"
            >
              {CONTACT_INFO.phoneDisplay}
            </a>

            <button
              onClick={onOpenBooking}
              className="bg-studio-800 text-studio-50 px-5 py-2.5 rounded-none text-xs font-semibold uppercase tracking-wider hover:bg-studio-700 transition-colors"
            >
              Request Appointment
            </button>
          </div>

          {/* Mobile Menu Text Trigger */}
          <div className="flex md:hidden items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-xs font-bold uppercase tracking-widest text-studio-800 px-3 py-1.5 border border-studio-800"
            >
              {mobileMenuOpen ? 'CLOSE' : 'MENU'}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF9F6] border-b border-studio-200 px-6 py-6 space-y-4 shadow-sm">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-semibold uppercase tracking-wider text-studio-800 hover:text-studio-500 border-b border-studio-100"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 space-y-3">
            <a 
              href={`tel:${CONTACT_INFO.phone}`}
              className="block text-center py-2 text-xs font-semibold uppercase tracking-wider text-studio-600 border border-studio-200"
            >
              Call: {CONTACT_INFO.phoneDisplay}
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full bg-studio-800 text-studio-50 py-3 text-xs font-semibold uppercase tracking-wider"
            >
              Request Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
