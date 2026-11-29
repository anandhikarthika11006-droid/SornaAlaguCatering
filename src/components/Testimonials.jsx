import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareQuote, Star, HeartHandshake, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cateringData';

export default function Testimonials() {
  const handleFeedbackWhatsApp = () => {
    const message = encodeURIComponent(
      `Hello Sorna Alagu Catering,\n\nI recently attended / booked an event catered by your team and would like to share my feedback and review.\n\nEvent Type:\nComments:`
    );
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background radial gradient */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 text-maroon-800 font-semibold text-xs tracking-[0.25em] uppercase mb-3">
            <span className="w-8 h-[2px] bg-gold-500 inline-block" />
            <span>CLIENT PERSPECTIVES</span>
            <span className="w-8 h-[2px] bg-gold-500 inline-block" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon-950 tracking-tight">
            GUEST EXPERIENCES & FEEDBACK
          </h2>
          <p className="mt-4 text-base sm:text-lg text-darkbrown/80 font-light">
            We hold our clients' celebrations in the highest esteem. Real guest feedback will be shared here as we continue to document our journeys.
          </p>
        </div>

        {/* Elegant Placeholder Showcase (Designed for easy replacement when client reviews are collected) */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-gradient-to-br from-cream-100 via-white to-cream-200 border-2 border-gold-500/30 rounded-2xl p-8 sm:p-12 shadow-luxury text-center overflow-hidden"
          >
            {/* Decorative Gold Leaf Motifs */}
            <div className="absolute top-4 left-6 text-gold-400/20 pointer-events-none">
              <MessageSquareQuote className="w-24 h-24" />
            </div>

            <div className="relative z-10 flex flex-col items-center">
              {/* Star Emblem Placeholder */}
              <div className="flex items-center space-x-1 mb-6 text-gold-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold-500" />
                ))}
              </div>

              <blockquote className="font-serif text-xl sm:text-2xl text-maroon-950 italic max-w-2xl leading-relaxed">
                "Our greatest joy is witnessing families celebrate life's most precious occasions around meals prepared with utmost purity and heartfelt hospitality."
              </blockquote>

              <div className="w-16 h-0.5 bg-gold-400 my-6" />

              <div className="text-center">
                <h4 className="font-serif text-lg font-bold text-maroon-900 tracking-wide">
                  Customer Reviews Showcase
                </h4>
                <p className="text-xs sm:text-sm text-darkbrown/70 mt-1 max-w-md mx-auto">
                  Verified testimonials from our wedding families and event hosts will be published in this space soon.
                </p>
              </div>

              {/* Invitation for Recent Clients */}
              <div className="mt-8 pt-6 border-t border-gold-500/20 w-full flex flex-col sm:flex-row items-center justify-center gap-4">
                <span className="text-xs text-darkbrown/80 font-medium">
                  Have we catered your celebration recently?
                </span>
                <button
                  type="button"
                  onClick={handleFeedbackWhatsApp}
                  className="inline-flex items-center space-x-2 px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-maroon-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 rounded-sm hover:from-gold-200 hover:to-gold-400 shadow-sm transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-maroon-950" />
                  <span>SHARE YOUR EXPERIENCE</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
