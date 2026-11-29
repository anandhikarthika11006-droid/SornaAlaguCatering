import React from 'react';
import { motion } from 'framer-motion';
import { UtensilsCrossed, Sparkles, ShieldCheck, Users, ScrollText, Clock } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/cateringData';

const iconMap = {
  UtensilsCrossed,
  Sparkles,
  ShieldCheck,
  Users,
  ScrollText,
  Clock
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative gradient dividers */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-maroon-800 font-semibold text-xs tracking-[0.25em] uppercase mb-3">
            <span className="w-8 h-[2px] bg-gold-500 inline-block" />
            <span>THE SORNA ALAGU COMMITMENT</span>
            <span className="w-8 h-[2px] bg-gold-500 inline-block" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon-950 tracking-tight">
            WHY CLIENTS TRUST OUR CATERING
          </h2>
          <p className="mt-4 text-base sm:text-lg text-darkbrown/80 font-light">
            Behind every memorable feast lies unwavering dedication to quality, punctuality, and heartfelt traditional hospitality.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, index) => {
            const IconComponent = iconMap[item.icon] || Sparkles;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 rounded-lg bg-cream-100/70 border border-gold-500/20 hover:border-gold-500/60 shadow-xs hover:shadow-luxury transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Icon badge */}
                  <div className="w-14 h-14 rounded-md bg-maroon-800 text-gold-300 flex items-center justify-center shadow-md mb-6 group-hover:scale-105 group-hover:bg-maroon-900 transition-all">
                    <IconComponent className="w-7 h-7 text-gold-400 group-hover:text-gold-200 transition-colors" />
                  </div>

                  <h3 className="font-serif text-xl font-bold text-maroon-950 group-hover:text-maroon-800 transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm text-darkbrown/75 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gold-500/10 flex items-center justify-between text-[11px] font-semibold text-gold-700 uppercase tracking-wider">
                  <span>Standard of Excellence</span>
                  <span className="w-2 h-2 rounded-full bg-gold-500" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
