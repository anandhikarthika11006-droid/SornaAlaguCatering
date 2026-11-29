import React from 'react';
import { Utensils, Phone, MessageCircle, MapPin, Heart } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/cateringData';

export default function Footer({ onSelectEvent }) {
  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleServiceClick = (e, eventType) => {
    e.preventDefault();
    if (onSelectEvent) {
      onSelectEvent(eventType);
    }
    const element = document.querySelector('#enquire');
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-maroon-950 text-cream-200 border-t border-gold-500/20 pt-16 pb-12 relative overflow-hidden">
      {/* Subtle gold ornamentation */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-gold-500/15">
          
          {/* Brand Info (Col span 5) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full border border-gold-400 bg-maroon-900 flex items-center justify-center text-gold-400 shadow-inner">
                <Utensils className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-wider text-white">
                  SORNA ALAGU
                </span>
                <span className="text-[10px] tracking-[0.25em] text-gold-400 font-semibold -mt-1">
                  CATERING
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-cream-200/80 max-w-sm leading-relaxed font-light">
              Traditional South Indian hospitality blended with modern culinary elegance. Serving authentic, soul-satisfying feasts for weddings, family milestones, and corporate celebrations.
            </p>

            <div className="pt-2 flex flex-col space-y-2 text-xs text-cream-200/90">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <span>{BUSINESS_INFO.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-gold-300 transition-colors">
                  +91 {BUSINESS_INFO.phone}
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <MessageCircle className="w-4 h-4 text-gold-400 flex-shrink-0" />
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-300 transition-colors text-gold-400 font-medium"
                >
                  WhatsApp: +91 {BUSINESS_INFO.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Navigation (Col span 3) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-gold-300">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-cream-200/80">
              <li>
                <a href="#home" onClick={(e) => handleScrollTo(e, '#home')} className="hover:text-gold-300 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleScrollTo(e, '#about')} className="hover:text-gold-300 transition-colors">
                  About Our Story
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleScrollTo(e, '#services')} className="hover:text-gold-300 transition-colors">
                  Catering Services
                </a>
              </li>
              <li>
                <a href="#menu" onClick={(e) => handleScrollTo(e, '#menu')} className="hover:text-gold-300 transition-colors">
                  Curated Menus
                </a>
              </li>
              <li>
                <a href="#why-us" onClick={(e) => handleScrollTo(e, '#why-us')} className="hover:text-gold-300 transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#gallery" onClick={(e) => handleScrollTo(e, '#gallery')} className="hover:text-gold-300 transition-colors">
                  Food & Event Gallery
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleScrollTo(e, '#contact')} className="hover:text-gold-300 transition-colors">
                  Contact Information
                </a>
              </li>
            </ul>
          </div>

          {/* Service Links (Col span 4) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-gold-300">
              Catering Offerings
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-cream-200/80">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <a
                    href="#enquire"
                    onClick={(e) => handleServiceClick(e, srv.eventType)}
                    className="hover:text-gold-300 transition-colors flex items-center justify-between group"
                  >
                    <span>{srv.title}</span>
                    <span className="text-[10px] text-gold-400/60 group-hover:text-gold-300 font-mono">Enquire &rarr;</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-maroon-950 bg-gradient-to-r from-gold-300 to-gold-400 rounded hover:from-gold-200 hover:to-gold-300 transition-all shadow"
              >
                <MessageCircle className="w-3.5 h-3.5 text-maroon-950" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-cream-200/60 gap-4">
          <p>© {BUSINESS_INFO.copyrightYear} {BUSINESS_INFO.name}. All Rights Reserved.</p>
          <p className="flex items-center space-x-1">
            <span>Crafted with devotion for authentic celebrations in {BUSINESS_INFO.shortLocation}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
