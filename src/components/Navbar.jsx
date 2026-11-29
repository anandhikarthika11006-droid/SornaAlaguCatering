import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Utensils, MessageCircle, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cateringData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Menu', href: '#menu' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-maroon-900/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-gold-500/20 py-3'
          : 'bg-gradient-to-b from-maroon-950/90 via-maroon-950/60 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="group flex items-center space-x-3 text-left focus:outline-none"
            aria-label="Sorna Alagu Catering Home"
          >
            <div className="w-10 h-10 rounded-full border border-gold-400/60 bg-maroon-950/80 flex items-center justify-center text-gold-400 group-hover:border-gold-300 transition-colors shadow-inner">
              <Utensils className="w-5 h-5 text-gold-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-wider text-white group-hover:text-gold-200 transition-colors">
                SORNA ALAGU
              </span>
              <span className="text-[10px] sm:text-xs tracking-[0.25em] text-gold-400 font-medium -mt-1">
                CATERING
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-7" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-sm font-medium text-cream-100/90 hover:text-gold-300 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold-400 hover:after:w-full after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA & Actions */}
          <div className="hidden sm:flex items-center space-x-4">
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-400 hover:text-gold-200 p-2 rounded-full hover:bg-white/10 transition-colors"
              title="Chat on WhatsApp"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>

            <a
              href="#enquire"
              onClick={(e) => handleLinkClick(e, '#enquire')}
              className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wider text-maroon-950 uppercase bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 rounded-sm hover:from-gold-200 hover:to-gold-400 shadow-md hover:shadow-gold-500/20 transition-all duration-200 active:scale-95"
            >
              BOOK YOUR EVENT
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center space-x-2 sm:hidden">
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gold-400 hover:text-gold-300"
              aria-label="Direct WhatsApp message"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-2 rounded-md text-gold-300 hover:text-white hover:bg-maroon-800 focus:outline-none focus:ring-2 focus:ring-gold-400"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-maroon-950/98 border-b border-gold-500/30 px-4 pt-3 pb-6 shadow-2xl animate-in slide-in-from-top duration-200">
          <div className="space-y-1 divide-y divide-maroon-800/60">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="flex items-center justify-between py-3 text-base font-medium text-cream-100 hover:text-gold-300 hover:pl-2 transition-all"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-gold-500/60" />
              </a>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-maroon-800/80 flex flex-col space-y-3">
            <a
              href="#enquire"
              onClick={(e) => handleLinkClick(e, '#enquire')}
              className="w-full text-center py-3 text-xs font-bold tracking-wider uppercase text-maroon-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 rounded shadow-md"
            >
              BOOK YOUR EVENT
            </a>
            <div className="flex items-center justify-center space-x-4 pt-2 text-gold-300 text-xs">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="flex items-center space-x-1.5 hover:text-gold-200"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+91 {BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
