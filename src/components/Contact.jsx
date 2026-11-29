import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, Clock, Calendar, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/cateringData';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-maroon-800 font-semibold text-xs tracking-[0.25em] uppercase mb-3">
            <span className="w-8 h-[2px] bg-gold-500 inline-block" />
            <span>CONNECT WITH US</span>
            <span className="w-8 h-[2px] bg-gold-500 inline-block" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon-950 tracking-tight">
            PLAN YOUR CELEBRATION WITH US
          </h2>
          <p className="mt-4 text-base sm:text-lg text-darkbrown/80 font-light">
            We are readily available to discuss menu selections, guest estimates, auspicious dates, and tailored catering setups.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          {/* Card 1: Direct Phone Call */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-xl bg-cream-100/70 border border-gold-500/25 flex flex-col items-center text-center shadow-card hover:shadow-luxury transition-all group"
          >
            <div className="w-14 h-14 rounded-full bg-maroon-800 text-gold-300 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Phone className="w-6 h-6 text-gold-400" />
            </div>
            <h3 className="font-serif text-lg font-bold text-maroon-950">Call Us Directly</h3>
            <p className="mt-2 text-xs sm:text-sm text-darkbrown/70 font-light">
              Speak with our event coordinator for immediate consultation.
            </p>
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="mt-6 inline-flex items-center space-x-2 px-5 py-2.5 rounded text-xs font-bold tracking-wider uppercase text-white bg-maroon-800 hover:bg-maroon-900 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>+91 {BUSINESS_INFO.phone}</span>
            </a>
          </motion.div>

          {/* Card 2: WhatsApp Chat */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-8 rounded-xl bg-maroon-950 text-white border-2 border-gold-500/40 flex flex-col items-center text-center shadow-luxury hover:scale-[1.02] transition-all relative overflow-hidden"
          >
            <div className="absolute -top-10 -right-10 w-28 h-28 bg-gold-400/10 rounded-full blur-xl" />
            <div className="w-14 h-14 rounded-full bg-gradient-to-r from-gold-300 to-gold-500 text-maroon-950 flex items-center justify-center mb-6 shadow-md">
              <MessageCircle className="w-7 h-7 text-maroon-950" />
            </div>
            <h3 className="font-serif text-lg font-bold text-white">WhatsApp Consultation</h3>
            <p className="mt-2 text-xs sm:text-sm text-cream-200/80 font-light">
              Instant messaging for custom menus, dates, and fast quotes.
            </p>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center space-x-2 px-6 py-2.5 rounded text-xs font-bold tracking-wider uppercase text-maroon-950 bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 hover:from-gold-200 hover:to-gold-400 shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4 text-maroon-950" />
              <span>CHAT ON WHATSAPP</span>
            </a>
          </motion.div>

          {/* Card 3: Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-8 rounded-xl bg-cream-100/70 border border-gold-500/25 flex flex-col items-center text-center shadow-card hover:shadow-luxury transition-all group"
          >
            <div className="w-14 h-14 rounded-full bg-maroon-800 text-gold-300 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <MapPin className="w-6 h-6 text-gold-400" />
            </div>
            <h3 className="font-serif text-lg font-bold text-maroon-950">Service Location</h3>
            <p className="mt-2 text-xs sm:text-sm text-darkbrown/70 font-light">
              Based in Amravathi Pudhur, catering to events across the region.
            </p>
            <div className="mt-6 inline-flex items-center space-x-2 px-4 py-2 rounded text-xs font-semibold text-maroon-900 bg-white border border-gold-500/30">
              <MapPin className="w-3.5 h-3.5 text-gold-600" />
              <span>{BUSINESS_INFO.shortLocation}</span>
            </div>
          </motion.div>

        </div>

        {/* Location & Booking Note Panel */}
        <div className="bg-cream-100 border border-gold-500/30 rounded-xl p-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-left">
            <h4 className="font-serif text-lg font-bold text-maroon-950 flex items-center space-x-2">
              <Clock className="w-5 h-5 text-gold-600" />
              <span>Consultation & Booking Availability</span>
            </h4>
            <p className="text-xs sm:text-sm text-darkbrown/80 font-light leading-relaxed">
              We welcome event inquiries every day from 8:00 AM to 9:00 PM IST. For auspicious muhurtham dates and peak wedding seasons, we recommend reserving early to secure your preferred catering schedule.
            </p>
          </div>

          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center space-x-2 px-6 py-3 text-xs font-bold tracking-wider uppercase text-white bg-maroon-800 hover:bg-maroon-900 rounded-sm shadow-md transition-all"
          >
            <span>VERIFY DATE ON WHATSAPP</span>
          </a>
        </div>

      </div>
    </section>
  );
}
