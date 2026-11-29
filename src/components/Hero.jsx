import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronDown, Calendar, Award, Utensils } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cateringData';

export default function Hero() {
  const scrollToSection = (e, id) => {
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

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 bg-maroon-950"
    >
      {/* Background Image with Cinematic Dark & Maroon Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=2000&q=85"
          alt="Traditional South Indian banana leaf wedding feast by Sorna Alagu Catering"
          className="w-full h-full object-cover object-center scale-105 animate-pulse duration-[12000ms]"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=2000&q=80';
          }}
        />
        {/* Layered overlays for dramatic depth and legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-maroon-950/95 via-maroon-950/80 to-maroon-950/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-950 via-transparent to-maroon-950/80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-maroon-950/40 to-maroon-950" />
      </div>

      {/* Decorative Gold Filigree Accents (Subtle borders) */}
      <div className="absolute top-28 left-6 right-6 bottom-16 pointer-events-none hidden md:block border border-gold-500/15 rounded-lg">
        <div className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-gold-400" />
        <div className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-gold-400" />
        <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-gold-400" />
        <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-gold-400" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Top Label */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-gold-400/40 bg-maroon-900/60 backdrop-blur-sm mb-6"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-ping" />
          <span className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-gold-300 uppercase">
            {BUSINESS_INFO.tagline}
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.12] max-w-4xl"
        >
          EVERY CELEBRATION <br />
          <span className="gold-gradient-text drop-shadow-sm">
            DESERVES A FEAST.
          </span>
        </motion.h1>

        {/* Supporting Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 text-base sm:text-lg md:text-xl text-cream-200/90 max-w-2xl font-light leading-relaxed"
        >
          {BUSINESS_INFO.subheadline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#services"
            onClick={(e) => scrollToSection(e, '#services')}
            className="w-full sm:w-auto px-8 py-4 text-xs sm:text-sm font-bold tracking-widest uppercase text-maroon-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 rounded-sm hover:from-gold-200 hover:to-gold-400 shadow-xl shadow-gold-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all text-center"
          >
            EXPLORE OUR SERVICES
          </a>
          <a
            href="#enquire"
            onClick={(e) => scrollToSection(e, '#enquire')}
            className="w-full sm:w-auto px-8 py-4 text-xs sm:text-sm font-bold tracking-widest uppercase text-cream-100 border border-gold-400/60 rounded-sm hover:bg-gold-400/10 hover:border-gold-300 hover:scale-[1.02] active:scale-[0.98] transition-all text-center backdrop-blur-sm"
          >
            PLAN YOUR EVENT
          </a>
        </motion.div>

        {/* Micro highlights badge row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-14 pt-8 border-t border-gold-500/20 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-3xl w-full text-cream-200/80 text-xs sm:text-sm"
        >
          <div className="flex items-center justify-center space-x-2">
            <Utensils className="w-4 h-4 text-gold-400 flex-shrink-0" />
            <span>Traditional Leaf Feasts</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <Award className="w-4 h-4 text-gold-400 flex-shrink-0" />
            <span>Uncompromised Quality</span>
          </div>
          <div className="col-span-2 sm:col-span-1 flex items-center justify-center space-x-2">
            <Calendar className="w-4 h-4 text-gold-400 flex-shrink-0" />
            <span>Flawless Event Service</span>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.a
          href="#about"
          onClick={(e) => scrollToSection(e, '#about')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mt-12 flex flex-col items-center text-gold-400/80 hover:text-gold-300 transition-colors cursor-pointer group"
          aria-label="Scroll to about section"
        >
          <span className="text-[10px] tracking-[0.25em] uppercase font-semibold mb-2 group-hover:tracking-[0.3em] transition-all">
            SCROLL TO DISCOVER
          </span>
          <ChevronDown className="w-4 h-4 animate-bounce text-gold-400" />
        </motion.a>
      </div>
    </section>
  );
}
