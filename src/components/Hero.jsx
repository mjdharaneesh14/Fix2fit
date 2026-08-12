import React from 'react';
import { CONTACT_INFO } from '../config/constants';

export default function Hero({ onOpenBooking }) {
  return (
    <section id="home" className="relative pt-36 pb-20 md:pt-44 md:pb-28 bg-[#FAF9F6] border-b border-[#E5E4DF]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Hero Column */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Top Minimal Pill Category */}
            <div className="inline-block border-b border-studio-800 pb-1">
              <span className="text-xs font-bold uppercase tracking-widest text-studio-800">
                Boutique Physical Therapy & Performance Studio — Chennai & Kovai
              </span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-studio-800 leading-[1.12] tracking-tight font-sans">
              Move Better. <br />
              <span className="font-normal italic text-studio-600">
                Live Better.
              </span>
            </h1>

            {/* Lead Description */}
            <p className="text-base sm:text-lg text-studio-600 max-w-xl leading-relaxed">
              Fix2Fit provides bespoke biomechanical evaluations, manual joint mobilization, and individual athletic retraining designed to eliminate discomfort and optimize physical performance across Tamil Nadu.
            </p>

            {/* Minimalist Feature List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs uppercase tracking-wider font-semibold text-studio-700">
              <div className="flex items-center gap-2">
                <span className="text-studio-400 font-bold">—</span>
                <span>Licensed Doctor Physical Therapists</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-studio-400 font-bold">—</span>
                <span>Personalized 1-on-1 Sessions</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-studio-400 font-bold">—</span>
                <span>Evidence-Based Rehabilitation</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-studio-400 font-bold">—</span>
                <span>Insurance & Direct Pay Support</span>
              </div>
            </div>

            {/* Clean Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-5">
              <button
                onClick={onOpenBooking}
                className="bg-studio-800 text-studio-50 px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-studio-700 transition-colors"
              >
                Request Appointment
              </button>

              <a
                href="#services"
                className="text-xs font-semibold uppercase tracking-widest text-studio-800 border-b border-studio-800 pb-1 hover:text-studio-500 hover:border-studio-500 transition-colors"
              >
                Explore Services —
              </a>
            </div>

            {/* Minimalist Editorial Metrics Bar */}
            <div className="pt-8 border-t border-studio-200 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <span className="block text-2xl font-bold text-studio-800">14+</span>
                <span className="text-[11px] uppercase tracking-wider text-studio-500 font-medium">Years Experience</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-studio-800">8,500+</span>
                <span className="text-[11px] uppercase tracking-wider text-studio-500 font-medium">Patients Treated</span>
              </div>
              <div>
                <span className="block text-2xl font-bold text-studio-800">99%</span>
                <span className="text-[11px] uppercase tracking-wider text-studio-500 font-medium">Recovery Rate</span>
              </div>
            </div>

          </div>

          {/* Right Hero Photograph Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative border border-studio-200 p-3 bg-white">
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80"
                alt="Physical Therapy Session at Fix2Fit Chennai"
                className="w-full h-[440px] object-cover filter contrast-[0.98]"
              />

              {/* Minimal Caption Box */}
              <div className="p-4 bg-studio-50 border-t border-studio-200 mt-3 flex items-center justify-between">
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-studio-800">Targeted Rehabilitation</span>
                  <span className="text-[11px] text-studio-500">Individual manual therapy & assessment</span>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-studio-700 border border-studio-300 px-2 py-1">
                  1-on-1 Care
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
