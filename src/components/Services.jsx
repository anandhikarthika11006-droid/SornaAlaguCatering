import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, Check } from 'lucide-react';
import { SERVICES } from '../data/cateringData';

export default function Services({ onSelectEvent }) {
  const handleEnquire = (eventType) => {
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
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-cream-200 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-maroon-800 font-semibold text-xs tracking-[0.25em] uppercase mb-3">
            <span className="w-8 h-[2px] bg-gold-500 inline-block" />
            <span>OUR CATERING SERVICES</span>
            <span className="w-8 h-[2px] bg-gold-500 inline-block" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon-950 tracking-tight">
            CRAFTED CELEBRATIONS FOR EVERY OCCASION
          </h2>
          <p className="mt-4 text-base sm:text-lg text-darkbrown/80 font-light">
            From auspicious sacred vows to joyous company milestones, we craft authentic, lavish, and memorable culinary moments tailored to your vision.
          </p>
        </div>

        {/* Services Grid with Asymmetric Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative flex flex-col bg-cream-100 rounded-lg overflow-hidden border border-gold-500/20 shadow-card hover:shadow-luxury transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative h-60 w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={`${service.title} by Sorna Alagu Catering`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/80 via-maroon-950/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                
                {/* Popular badge */}
                {service.popular && (
                  <span className="absolute top-4 right-4 px-3 py-1 bg-gold-500 text-maroon-950 text-[10px] font-bold uppercase tracking-wider rounded-sm shadow-md flex items-center space-x-1">
                    <Sparkles className="w-3 h-3" />
                    <span>Popular</span>
                  </span>
                )}

                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-300">
                    Catering Service #{index + 1}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-white tracking-wide">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-sm text-darkbrown/85 font-medium leading-relaxed">
                    {service.shortDesc}
                  </p>
                  <p className="mt-2 text-xs text-darkbrown/70 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Highlights list */}
                  <div className="mt-4 pt-4 border-t border-gold-500/15 space-y-2">
                    {service.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center space-x-2 text-xs text-darkbrown/80">
                        <Check className="w-3.5 h-3.5 text-gold-600 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-6 pt-4 border-t border-gold-500/15">
                  <button
                    type="button"
                    onClick={() => handleEnquire(service.eventType)}
                    className="w-full py-2.5 px-4 text-xs font-bold tracking-wider uppercase text-maroon-900 border border-maroon-800/30 rounded-sm hover:bg-maroon-800 hover:text-white transition-all flex items-center justify-center space-x-2 group-hover:border-maroon-800"
                  >
                    <span>ENQUIRE FOR THIS EVENT</span>
                    <ArrowUpRight className="w-4 h-4 text-gold-600 group-hover:text-gold-300 transition-colors" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
