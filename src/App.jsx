import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Facility from './components/Facility';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import RequestForm from './components/RequestForm';
import Footer from './components/Footer';

export default function App() {
  const [preselectedService, setPreselectedService] = useState('');
  const [preselectedDoctor, setPreselectedDoctor] = useState('');

  const scrollToForm = () => {
    const element = document.getElementById('request-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenBooking = () => {
    scrollToForm();
  };

  const handleSelectServiceForBooking = (serviceTitle) => {
    setPreselectedService(serviceTitle);
    scrollToForm();
  };

  const handleSelectDoctorForBooking = (doctorName) => {
    setPreselectedDoctor(doctorName);
    scrollToForm();
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col font-sans selection:bg-studio-800 selection:text-white">
      {/* Toast Notification Provider */}
      <Toaster 
        position="top-right" 
        toastOptions={{
          duration: 4500,
          style: {
            background: '#1A2E2B',
            color: '#FAF9F6',
            borderRadius: '0px',
            border: '1px solid #E5E4DF',
            fontSize: '12px',
            fontFamily: 'Inter, sans-serif',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            fontWeight: 600,
            padding: '12px 18px',
          },
          success: {
            iconTheme: {
              primary: '#5C736F',
              secondary: '#FAF9F6',
            },
          },
          error: {
            iconTheme: {
              primary: '#DC2626',
              secondary: '#FAF9F6',
            },
          }
        }} 
      />

      {/* Navigation Bar */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Content */}
      <main className="flex-1">
        <Hero onOpenBooking={handleOpenBooking} />
        <About onOpenBooking={handleOpenBooking} />
        <Services onSelectServiceForBooking={handleSelectServiceForBooking} />
        <Facility />
        <Team onSelectDoctorForBooking={handleSelectDoctorForBooking} />
        <Testimonials />
        <RequestForm 
          preselectedService={preselectedService} 
          preselectedDoctor={preselectedDoctor} 
        />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
