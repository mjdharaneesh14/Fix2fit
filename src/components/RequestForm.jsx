import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import toast from 'react-hot-toast';
import { submitRequestForm } from '../services/api';
import { CONTACT_INFO } from '../config/constants';

export default function RequestForm({ preselectedService, preselectedDoctor }) {
  const [formData, setFormData] = useState({
    locationPreference: 'In-Clinic Studio (Chennai)',
    firstName: '',
    lastName: '',
    fullName: '',
    email: '',
    phone: '',
    treatment: 'Physical Therapy & Alignment',
    specialist: 'Any Available Specialist',
    date: '',
    time: 'Morning (8:00 AM - 12:00 PM)',
    symptoms: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const specialistsList = [
    'Any Available Specialist',
    'Dr. Aravind Swamy, DPT (Lead Physical Therapist - Chennai)',
    'Dr. Kavitha Rajan, MPT (Senior Sports Rehab Specialist - Coimbatore)',
    'Dr. Vignesh Kumar, DPT (Spine & IT Posture Clinician)',
    'Dr. Meera Sundaram, MPT (Performance & Fit Specialist)'
  ];

  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, treatment: preselectedService }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedDoctor) {
      const found = specialistsList.find(s => s.includes(preselectedDoctor)) || preselectedDoctor;
      setFormData(prev => ({ ...prev, specialist: found }));
    }
  }, [preselectedDoctor]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [name]: value };
      if (name === 'firstName' || name === 'lastName') {
        updated.fullName = `${updated.firstName.trim()} ${updated.lastName.trim()}`.trim();
      }
      return updated;
    });

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (formData.phone.trim().length < 7) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.date) {
      newErrors.date = 'Please select a preferred date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      toast.error('Please complete all required fields.');
      return;
    }

    setIsSubmitting(true);
    setIsSuccess(false);

    const finalPayload = {
      locationPreference: formData.locationPreference,
      fullName: formData.fullName || `${formData.firstName.trim()} ${formData.lastName.trim()}`,
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      treatment: formData.treatment,
      specialist: formData.specialist,
      date: formData.date,
      time: formData.time,
      symptoms: formData.symptoms.trim()
    };

    try {
      const res = await submitRequestForm(finalPayload);
      if (res.success) {
        setIsSuccess(true);
        toast.success('Your appointment request has been submitted to Google Sheets!');
        
        try {
          confetti({
            particleCount: 70,
            spread: 60,
            origin: { y: 0.6 }
          });
        } catch {
          // fallback
        }

        setFormData({
          locationPreference: 'In-Clinic Studio (Chennai)',
          firstName: '',
          lastName: '',
          fullName: '',
          email: '',
          phone: '',
          treatment: 'Physical Therapy & Alignment',
          specialist: 'Any Available Specialist',
          date: '',
          time: 'Morning (8:00 AM - 12:00 PM)',
          symptoms: ''
        });
      } else {
        toast.error(res.message || 'Submission failed.');
      }
    } catch (err) {
      toast.error('An error occurred during submission.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="request-form" className="py-20 md:py-28 bg-[#FAF9F6]">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="max-w-xl mb-12 space-y-3 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-studio-500 block">
            Schedule Session
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-studio-800 font-sans tracking-tight">
            Submit Your Information
          </h2>
          <p className="text-studio-600 text-sm leading-relaxed">
            Fill out your details below to log your appointment request directly into our intake queue. You may also call our Chennai intake desk directly at <a href={`tel:${CONTACT_INFO.phone}`} className="font-bold text-studio-800 underline">{CONTACT_INFO.phoneDisplay}</a>.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white p-8 sm:p-10 border border-studio-200 text-left space-y-8">
          
          {/* Success Banner */}
          {isSuccess && (
            <div className="p-4 border border-studio-800 bg-studio-50 text-studio-900 text-xs">
              <span className="font-bold uppercase tracking-wider block mb-1">REQUEST LOGGED SUCCESSFULLY</span>
              <p className="text-studio-600">
                Your payload has been recorded into our Apps Script schedule system. Our Tamil Nadu intake coordinator will contact you shortly to confirm your session.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            
            {/* Location Preference */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-studio-700 mb-2">
                Location Preference
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: 'In-Clinic Studio (Chennai)', label: 'In-Clinic Studio (Chennai / Kovai)', desc: 'Full studio evaluation & manual care' },
                  { id: 'Home Visit / Telehealth Care', label: 'Home Visit / Telehealth', desc: 'At-home therapy & virtual consultation' }
                ].map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setFormData(prev => ({ ...prev, locationPreference: item.id }))}
                    className={`p-4 border text-left transition-colors ${
                      formData.locationPreference === item.id
                        ? 'border-studio-800 bg-studio-50'
                        : 'border-studio-200 bg-white hover:bg-studio-50'
                    }`}
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-studio-800 block">
                      {item.label}
                    </span>
                    <span className="text-[11px] text-studio-500 block mt-0.5">
                      {item.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Names Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-xs font-bold uppercase tracking-widest text-studio-700 mb-2">
                  First Name <span className="text-studio-400">*</span>
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="First name"
                  className={`w-full px-4 py-3 border text-xs focus:outline-none focus:border-studio-800 ${
                    errors.firstName ? 'border-red-500 bg-red-50/20' : 'border-studio-200 bg-studio-50/40'
                  }`}
                />
                {errors.firstName && <p className="text-[11px] text-red-600 mt-1">{errors.firstName}</p>}
              </div>

              <div>
                <label htmlFor="lastName" className="block text-xs font-bold uppercase tracking-widest text-studio-700 mb-2">
                  Last Name <span className="text-studio-400">*</span>
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Last name"
                  className={`w-full px-4 py-3 border text-xs focus:outline-none focus:border-studio-800 ${
                    errors.lastName ? 'border-red-500 bg-red-50/20' : 'border-studio-200 bg-slate-50/40'
                  }`}
                />
                {errors.lastName && <p className="text-[11px] text-red-600 mt-1">{errors.lastName}</p>}
              </div>
            </div>

            {/* Email & Phone Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-xs font-bold uppercase tracking-widest text-studio-700 mb-2">
                  Email Address <span className="text-studio-400">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className={`w-full px-4 py-3 border text-xs focus:outline-none focus:border-studio-800 ${
                    errors.email ? 'border-red-500 bg-red-50/20' : 'border-studio-200 bg-studio-50/40'
                  }`}
                />
                {errors.email && <p className="text-[11px] text-red-600 mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-widest text-studio-700 mb-2">
                  Phone Number <span className="text-studio-400">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={CONTACT_INFO.phoneDisplay}
                  className={`w-full px-4 py-3 border text-xs focus:outline-none focus:border-studio-800 ${
                    errors.phone ? 'border-red-500 bg-red-50/20' : 'border-studio-200 bg-studio-50/40'
                  }`}
                />
                {errors.phone && <p className="text-[11px] text-red-600 mt-1">{errors.phone}</p>}
              </div>
            </div>

            {/* Treatment & Specialist Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="treatment" className="block text-xs font-bold uppercase tracking-widest text-studio-700 mb-2">
                  Treatment Pathway
                </label>
                <select
                  id="treatment"
                  name="treatment"
                  value={formData.treatment}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-studio-200 bg-studio-50/40 text-xs focus:outline-none focus:border-studio-800"
                >
                  <option value="Sports Rehabilitation">Sports Rehabilitation</option>
                  <option value="Postural & Spine Realignment">Postural & Spine Realignment</option>
                  <option value="Post-Operative Care">Post-Operative Care</option>
                  <option value="Athletic Performance Enhancement">Athletic Performance Enhancement</option>
                  <option value="General Wellness Consultation">General Wellness Consultation</option>
                </select>
              </div>

              <div>
                <label htmlFor="specialist" className="block text-xs font-bold uppercase tracking-widest text-studio-700 mb-2">
                  Preferred Specialist
                </label>
                <select
                  id="specialist"
                  name="specialist"
                  value={formData.specialist}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-studio-200 bg-studio-50/40 text-xs focus:outline-none focus:border-studio-800"
                >
                  {specialistsList.map((spec, i) => (
                    <option key={i} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Date & Time Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="date" className="block text-xs font-bold uppercase tracking-widest text-studio-700 mb-2">
                  Preferred Date <span className="text-studio-400">*</span>
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border text-xs focus:outline-none focus:border-studio-800 ${
                    errors.date ? 'border-red-500 bg-red-50/20' : 'border-studio-200 bg-studio-50/40'
                  }`}
                />
                {errors.date && <p className="text-[11px] text-red-600 mt-1">{errors.date}</p>}
              </div>

              <div>
                <label htmlFor="time" className="block text-xs font-bold uppercase tracking-widest text-studio-700 mb-2">
                  Preferred Time Window
                </label>
                <select
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-studio-200 bg-studio-50/40 text-xs focus:outline-none focus:border-studio-800"
                >
                  <option value="Morning (8:00 AM - 12:00 PM)">Morning (8:00 AM - 12:00 PM)</option>
                  <option value="Afternoon (12:00 PM - 4:00 PM)">Afternoon (12:00 PM - 4:00 PM)</option>
                  <option value="Evening (4:00 PM - 8:00 PM)">Evening (4:00 PM - 8:00 PM)</option>
                </select>
              </div>
            </div>

            {/* Symptoms / Notes Textarea */}
            <div>
              <label htmlFor="symptoms" className="block text-xs font-bold uppercase tracking-widest text-studio-700 mb-2">
                Describe Symptoms or Additional Notes (Optional)
              </label>
              <textarea
                id="symptoms"
                name="symptoms"
                rows={4}
                value={formData.symptoms}
                onChange={handleChange}
                placeholder="Describe pain areas, joint stiffness, or recovery goals..."
                className="w-full px-4 py-3 border border-studio-200 bg-studio-50/40 text-xs focus:outline-none focus:border-studio-800"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-studio-800 text-studio-50 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-studio-700 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? 'Transmitting Request Payload...' : 'Submit Information Request'}
              </button>
            </div>

            <p className="text-center text-[11px] text-studio-400 uppercase tracking-wider pt-2">
              Transmission targets Apps Script Google Sheet Endpoint
            </p>

          </form>

        </div>

      </div>
    </section>
  );
}
