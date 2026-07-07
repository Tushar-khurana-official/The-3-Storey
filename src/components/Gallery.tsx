"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

interface GalleryItem {
  id: number;
  src: string;
  title: string;
  category: string;
  span: string; // for masonry grid layouts
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    src: "/frontpage.jpg",
    title: "Main Dining Ambiance",
    category: "Ambiance",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: 2,
    src: "/images/brand_indian.png",
    title: "Traditional Copper Dinnerware",
    category: "Shudh Spicy",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 3,
    src: "/images/brand_bistro.png",
    title: "Modern Café Coffee & Platters",
    category: "Khana Bistro",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 4,
    src: "/images/brand_rosegarden.png",
    title: "The Rose Garden Rooftop setup",
    category: "The Rose Garden",
    span: "md:col-span-1 md:row-span-2",
  },
  {
    id: 5,
    src: "/images/about_details.png",
    title: "Chef Plating Signature Dish",
    category: "Culinary Art",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 6,
    src: "/images/dish_tandoori.png",
    title: "Smoky Tandoori Platter",
    category: "Gourmet Food",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    id: 7,
    src: "/images/event_dining.png",
    title: "Luxury Anniversary Setup",
    category: "Events",
    span: "md:col-span-2 md:row-span-1",
  },
];

export default function Gallery() {
  const [activeImageIdx, setActiveImageIdx] = useState<number | null>(null);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIdx !== null) {
      setActiveImageIdx((activeImageIdx + 1) % galleryItems.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIdx !== null) {
      setActiveImageIdx((activeImageIdx - 1 + galleryItems.length) % galleryItems.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-luxury-bg border-b border-luxury-border/30 relative overflow-hidden">
      {/* Decorative Light */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-gold/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] text-gold font-medium block">
            Visual Storytelling
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-white">
            Our Gallery <span className="font-semibold gold-text-gradient">Spaces</span>
          </h2>
          <div className="w-20 h-[1.5px] bg-gold mx-auto mt-4" />
          <p className="text-sm font-light text-luxury-secondary leading-relaxed">
            Take a visual tour through our beautifully designed floors, gourmet dishes, and customized event configurations.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 auto-rows-[220px]">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onClick={() => setActiveImageIdx(idx)}
              className={`group relative overflow-hidden rounded-2xl border border-luxury-border cursor-pointer ${item.span}`}
            >
              {/* Image */}
              <Image
                src={item.src}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-gold font-medium mb-1 block">
                      {item.category}
                    </span>
                    <h3 className="text-sm font-semibold text-white font-display">
                      {item.title}
                    </h3>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-gold flex items-center justify-center bg-black/40">
                    <ZoomIn className="w-4 h-4 text-gold" />
                  </div>
                </div>
              </div>

              {/* Thin gold border highlight on hover */}
              <div className="absolute inset-0 border border-transparent group-hover:border-gold/30 rounded-2xl transition-all duration-300 pointer-events-none z-20" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Custom Glassmorphism Lightbox */}
      <AnimatePresence>
        {activeImageIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImageIdx(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-10"
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveImageIdx(null)}
              className="absolute top-6 right-6 z-55 w-10 h-10 rounded-full border border-white/20 bg-black/50 text-white flex items-center justify-center hover:text-gold hover:border-gold transition-colors cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev Button */}
            <button
              onClick={handlePrev}
              className="absolute left-6 w-12 h-12 rounded-full border border-white/10 bg-black/40 text-white flex items-center justify-center hover:text-gold hover:border-gold transition-colors z-55 cursor-pointer"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-6 w-12 h-12 rounded-full border border-white/10 bg-black/40 text-white flex items-center justify-center hover:text-gold hover:border-gold transition-colors z-55 cursor-pointer"
              aria-label="Next Image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image Contain Box */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full h-[70vh] sm:h-[80vh] flex flex-col items-center justify-center"
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-luxury-border shadow-2xl bg-black">
                <Image
                  src={galleryItems[activeImageIdx].src}
                  alt={galleryItems[activeImageIdx].title}
                  fill
                  className="object-contain"
                />
              </div>

              {/* Image Description Box */}
              <div className="absolute bottom-4 left-4 right-4 glass-panel rounded-xl py-3 px-5 text-center">
                <span className="text-[10px] uppercase tracking-widest text-gold font-medium block">
                  {galleryItems[activeImageIdx].category}
                </span>
                <p className="text-sm font-display text-white font-medium">
                  {galleryItems[activeImageIdx].title}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
