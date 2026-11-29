import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, HeartHandshake, Utensils, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';

export default function About() {
  const highlights = [
    { title: "Authentic South Indian flavours", desc: "Recipes rooted in time-tested regional culinary heritage." },
    { title: "Freshly prepared food", desc: "Cooked fresh on the day of your celebration with pristine care." },
    { title: "Quality ingredients", desc: "Hand-selected spices, pure desi ghee, and top-tier farm produce." },
    { title: "Attention to hygiene", desc: "Stringent sanitation from kitchen prep to dining presentation." },
    { title: "Professional catering service", desc: "Attentive, uniform-groomed personnel ensuring graceful service." },
    { title: "Memorable hospitality", desc: "Treating your esteemed guests with warmth and genuine care." }
  ];

  const scrollToServices = (e) => {
    e.preventDefault();
    const element = document.querySelector('#services');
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
    <section id="about" className="py-24 bg-cream-200 relative overflow-hidden">
      {/* Subtle background ornamentation */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-maroon-800/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Storytelling & Asymmetric Photography */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            {/* Primary Main Image */}
            <div className="relative rounded-lg overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80"
                alt="South Indian traditional feast dining experience by Sorna Alagu Catering"
                className="w-full h-[460px] object-cover hover:scale-105 transition-transform duration-700"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=900&q=80';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/70 via-transparent to-transparent" />
              
              {/* Badge Overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-maroon-950/90 backdrop-blur-md rounded border border-gold-400/40 text-cream-100 shadow-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center text-gold-400 flex-shrink-0">
                    <HeartHandshake className="w-5 h-5 text-gold-400" />
                  </div>
                  <div>
                    <h3 className="font-serif text-sm font-bold text-white tracking-wide">Tradition in Every Bite</h3>
                    <p className="text-xs text-gold-200/90 mt-0.5">Cherished flavors crafted with devotion.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Floating Accent Card */}
            <div className="hidden sm:block absolute -top-6 -right-6 w-36 h-36 bg-maroon-900 text-gold-200 p-4 rounded-lg shadow-xl border-2 border-gold-400/30 flex flex-col justify-center items-center text-center">
              <Sparkles className="w-6 h-6 text-gold-400 mb-1" />
              <span className="font-serif text-xs font-semibold text-white uppercase tracking-wider">Freshly Ground</span>
              <span className="text-[10px] text-gold-300 mt-1">Authentic Spices</span>
            </div>
          </motion.div>

          {/* Right Column: Editorial Text & Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Section Tag */}
            <div className="inline-flex items-center space-x-2 text-maroon-800 font-semibold text-xs tracking-[0.25em] uppercase mb-3">
              <span className="w-8 h-[2px] bg-gold-500 inline-block" />
              <span>OUR STORY</span>
            </div>

            {/* Headline */}
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon-950 tracking-tight leading-tight">
              MORE THAN FOOD. <br />
              <span className="text-maroon-800 italic font-medium">IT'S AN EXPERIENCE.</span>
            </h2>

            {/* Description */}
            <p className="mt-6 text-base sm:text-lg text-darkbrown/85 leading-relaxed">
              At Sorna Alagu Catering, we believe every celebration deserves food that brings people together. With a focus on authentic flavours, freshly prepared dishes, quality ingredients and thoughtful hospitality, we aim to make every gathering a memorable experience.
            </p>

            <p className="mt-4 text-sm sm:text-base text-darkbrown/75 leading-relaxed">
              Whether it is the revered rituals of a traditional wedding feast served on vibrant plantain leaves or an elegant celebration buffet, we pour dedicated attention into every course, ensuring every single guest departs with joyful contentment.
            </p>

            {/* Core Highlights Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start space-x-3 p-3 rounded-md bg-white/70 border border-gold-500/20 shadow-xs hover:border-gold-500/50 transition-all">
                  <CheckCircle2 className="w-5 h-5 text-gold-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-maroon-950">{item.title}</h4>
                    <p className="text-xs text-darkbrown/70 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-10">
              <a
                href="#services"
                onClick={scrollToServices}
                className="inline-flex items-center space-x-3 px-7 py-3.5 text-xs sm:text-sm font-bold tracking-widest uppercase text-white bg-maroon-800 hover:bg-maroon-900 rounded-sm shadow-md hover:shadow-maroon-950/20 transition-all group"
              >
                <span>DISCOVER OUR SERVICES</span>
                <ArrowRight className="w-4 h-4 text-gold-400 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
