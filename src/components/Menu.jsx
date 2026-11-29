import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Info, Sparkles, ChefHat } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, BUSINESS_INFO } from '../data/cateringData';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0].id);

  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeCategory);

  const handleRequestMenuWhatsApp = () => {
    const activeCategoryLabel = MENU_CATEGORIES.find(c => c.id === activeCategory)?.label || "Full Menu";
    const message = encodeURIComponent(
      `Hello Sorna Alagu Catering,\n\nI would like to request your complete catering menu and availability for an upcoming event, especially regarding "${activeCategoryLabel}". Please share your packages and options.\n\nThank you!`
    );
    window.open(`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <section id="menu" className="py-24 bg-cream-200 relative overflow-hidden">
      {/* Decorative background flair */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-maroon-800 font-semibold text-xs tracking-[0.25em] uppercase mb-3">
            <span className="w-8 h-[2px] bg-gold-500 inline-block" />
            <span>AUTHENTIC CUISINE</span>
            <span className="w-8 h-[2px] bg-gold-500 inline-block" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon-950 tracking-tight">
            TRADITIONAL TASTES & MASTERFUL RECIPES
          </h2>
          <p className="mt-4 text-base sm:text-lg text-darkbrown/80 font-light">
            Every dish is thoughtfully prepared using time-honoured culinary techniques, fresh spices, and uncompromised ingredients.
          </p>
        </div>

        {/* Category Tabs (Horizontally scrollable on mobile, elegant on desktop) */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 mb-10 no-scrollbar space-x-2 sm:space-x-3 px-2">
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-shrink-0 px-4 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-maroon-800 text-gold-200 shadow-md border border-gold-400/40'
                    : 'bg-white/80 text-darkbrown/80 hover:bg-white hover:text-maroon-900 border border-gold-500/15'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Menu Items Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-lg overflow-hidden border border-gold-500/20 shadow-card hover:shadow-luxury transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Food Image */}
                  <div className="relative h-48 w-full overflow-hidden bg-maroon-950">
                    <img
                      src={item.image}
                      alt={`${item.name} by Sorna Alagu Catering`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Tags */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {item.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded text-[10px] font-semibold bg-maroon-900/85 text-gold-300 backdrop-blur-xs border border-gold-400/30"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5">
                    <h3 className="font-serif text-lg font-bold text-maroon-950 group-hover:text-maroon-800 transition-colors">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-darkbrown/75 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs text-maroon-900/70 border-t border-gold-500/10">
                  <span className="flex items-center space-x-1 font-medium">
                    <ChefHat className="w-3.5 h-3.5 text-gold-600" />
                    <span>Prepared Fresh On-Site</span>
                  </span>
                  <span className="text-[11px] text-gold-700 font-semibold tracking-wide">
                    Customizable
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Clear Illustrative Disclaimer Banner & WhatsApp Request CTA */}
        <div className="mt-14 max-w-4xl mx-auto bg-white/90 border border-gold-500/30 rounded-lg p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start space-x-3 text-left">
            <Info className="w-5 h-5 text-gold-600 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-darkbrown/80 leading-relaxed">
              <strong className="text-maroon-950 font-semibold">Illustrative Menu Note:</strong> The dishes shown represent signature highlights from our extensive catering catalogue. Complete multi-course menus, dietary customizations, live counters, and final dish combinations are custom-designed for each event and confirmed directly with our team.
            </div>
          </div>

          <button
            type="button"
            onClick={handleRequestMenuWhatsApp}
            className="flex-shrink-0 inline-flex items-center space-x-2 px-6 py-3 text-xs font-bold tracking-wider uppercase text-white bg-maroon-800 hover:bg-maroon-900 rounded-sm shadow-md transition-all active:scale-95"
          >
            <MessageCircle className="w-4 h-4 text-gold-300" />
            <span>REQUEST OUR MENU</span>
          </button>
        </div>

      </div>
    </section>
  );
}
