import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, FileText, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cateringData';

export default function CTA() {
  const scrollToEnquiry = (e) => {
    e.preventDefault();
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
    <section className="relative py-24 bg-maroon-950 overflow-hidden">
      {/* Background Photography with Warm Rich Lighting and Maroon Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2000&q=80"
          alt="Grand South Indian wedding dining and celebration setup"
          className="w-full h-full object-cover object-center opacity-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-maroon-950/95 via-maroon-950/90 to-maroon-950/95" />
      </div>

      {/* Decorative Gold Filigree Details */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="p-8 sm:p-14 rounded-2xl border border-gold-500/30 bg-maroon-900/60 backdrop-blur-md shadow-2xl"
        >
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-gold-400/40 bg-maroon-950/80 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span className="text-[11px] font-semibold tracking-[0.2em] text-gold-300 uppercase">
              RESERVE YOUR DATE TODAY
            </span>
          </div>

          {/* Headline */}
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
            LET'S MAKE YOUR SPECIAL <br className="hidden sm:block" />
            <span className="gold-gradient-text">OCCASION DELICIOUS.</span>
          </h2>

          {/* Description */}
          <p className="mt-6 text-base sm:text-lg text-cream-200/90 max-w-2xl mx-auto font-light leading-relaxed">
            Planning a wedding, engagement, family celebration or corporate event? Let us take care of the food while you enjoy every moment.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#enquire"
              onClick={scrollToEnquiry}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 text-xs sm:text-sm font-bold tracking-widest uppercase text-maroon-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 rounded-sm hover:from-gold-200 hover:to-gold-400 shadow-xl shadow-gold-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <FileText className="w-4 h-4 text-maroon-950" />
              <span>GET A CATERING QUOTE</span>
            </a>

            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 text-xs sm:text-sm font-bold tracking-widest uppercase text-cream-100 border border-gold-400/60 rounded-sm hover:bg-gold-400/10 hover:border-gold-300 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 text-gold-400" />
              <span>CHAT ON WHATSAPP</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
