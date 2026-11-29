import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/cateringData';

const categories = ["All", "Weddings", "Traditional Meals", "Buffet", "Special Dishes"];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null);

  const filteredItems = selectedCategory === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const openLightbox = (index) => {
    setActiveLightboxIndex(index);
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
  };

  const showNext = useCallback(() => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) => (prev + 1) % filteredItems.length);
    }
  }, [activeLightboxIndex, filteredItems.length]);

  const showPrev = useCallback(() => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    }
  }, [activeLightboxIndex, filteredItems.length]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeLightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNext();
      if (e.key === 'ArrowLeft') showPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxIndex, showNext, showPrev]);

  // Prevent background scrolling when lightbox is open
  useEffect(() => {
    if (activeLightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [activeLightboxIndex]);

  return (
    <section id="gallery" className="py-24 bg-cream-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-maroon-800 font-semibold text-xs tracking-[0.25em] uppercase mb-3">
            <span className="w-8 h-[2px] bg-gold-500 inline-block" />
            <span>VISUAL FEAST</span>
            <span className="w-8 h-[2px] bg-gold-500 inline-block" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon-950 tracking-tight">
            MOMENTS OF HOSPITALITY & CULINARY ART
          </h2>
          <p className="mt-4 text-base sm:text-lg text-darkbrown/80 font-light">
            A visual glimpse into our wedding feasts, banana leaf service, live buffet displays, and signature delicacies.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                setActiveLightboxIndex(null);
              }}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-maroon-800 text-gold-200 shadow-md border border-gold-400/40'
                  : 'bg-white/90 text-darkbrown/80 hover:bg-white hover:text-maroon-900 border border-gold-500/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                className="group relative h-72 rounded-lg overflow-hidden border border-gold-500/25 shadow-card cursor-pointer bg-maroon-950"
                onClick={() => openLightbox(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(index);
                  }
                }}
                aria-label={`View photo: ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80';
                  }}
                />

                {/* Gradient and Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/90 via-maroon-950/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-[11px] font-semibold tracking-wider text-gold-400 uppercase">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-white mt-1 group-hover:text-gold-200 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-cream-200/80 mt-1 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.description}
                  </p>
                </div>

                {/* View Icon Badge */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-maroon-950/70 border border-gold-400/50 flex items-center justify-center text-gold-300 opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activeLightboxIndex !== null && filteredItems[activeLightboxIndex] && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
              onClick={closeLightbox}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  closeLightbox();
                }}
                className="absolute top-5 right-5 sm:top-6 sm:right-6 p-3 rounded-full bg-maroon-950/90 border border-gold-400/60 text-gold-300 hover:text-white hover:bg-maroon-800 transition-all z-[70] cursor-pointer shadow-lg focus:outline-none"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Prev Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-maroon-950/80 border border-gold-400/40 text-gold-300 hover:text-white hover:bg-maroon-800 transition-all z-[70] cursor-pointer shadow-lg focus:outline-none"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Next Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-maroon-950/80 border border-gold-400/40 text-gold-300 hover:text-white hover:bg-maroon-800 transition-all z-[70] cursor-pointer shadow-lg focus:outline-none"
                aria-label="Next Image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Modal Content */}
              <div
                className="relative max-w-4xl max-h-[85vh] flex flex-col items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={filteredItems[activeLightboxIndex].image}
                  alt={filteredItems[activeLightboxIndex].title}
                  className="max-h-[68vh] w-auto max-w-full object-contain rounded-md shadow-2xl border border-gold-400/20"
                />

                <div className="mt-4 text-center text-white max-w-xl">
                  <div className="flex items-center justify-center space-x-2 text-gold-400 text-xs font-semibold uppercase tracking-widest mb-1">
                    <span>{filteredItems[activeLightboxIndex].category}</span>
                    <span>•</span>
                    <span>{activeLightboxIndex + 1} of {filteredItems.length}</span>
                  </div>
                  <h4 className="font-serif text-xl font-bold text-white">
                    {filteredItems[activeLightboxIndex].title}
                  </h4>
                  <p className="mt-1 text-sm text-cream-200/80">
                    {filteredItems[activeLightboxIndex].description}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
