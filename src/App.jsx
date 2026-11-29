import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Menu from './components/Menu';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import EnquiryForm from './components/EnquiryForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from './data/cateringData';

export default function App() {
  const [selectedEventType, setSelectedEventType] = useState('Wedding');

  const handleSelectEvent = (eventType) => {
    setSelectedEventType(eventType);
  };

  return (
    <div className="min-h-screen bg-cream-200 text-darkbrown font-sans flex flex-col selection:bg-maroon-800 selection:text-gold-200">
      {/* Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <About />

        {/* Services Section */}
        <Services onSelectEvent={handleSelectEvent} />

        {/* Menu Showcase */}
        <Menu />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Gallery Section */}
        <Gallery />

        {/* Testimonials Placeholder */}
        <Testimonials />

        {/* Cinematic CTA Section */}
        <CTA />

        {/* Catering Enquiry Form with WhatsApp Delivery */}
        <EnquiryForm preselectedEvent={selectedEventType} />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer onSelectEvent={handleSelectEvent} />

      {/* Floating WhatsApp Quick Action Button */}
      <aside aria-label="Quick contact" className="fixed bottom-6 right-6 z-40">
        <a
          href={BUSINESS_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center bg-[#25D366] hover:bg-[#20ba5a] text-white p-3.5 sm:px-4 sm:py-3 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 border-2 border-white/40"
          aria-label="Direct WhatsApp Message to Sorna Alagu Catering"
        >
          <MessageCircle className="w-6 h-6 fill-white text-[#25D366]" />
          <span className="hidden sm:inline-block ml-2 text-xs font-bold tracking-wider uppercase font-sans pr-1">
            Chat on WhatsApp
          </span>
        </a>
      </aside>
    </div>
  );
}
