"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Calendar, BookOpen, MapPin, Clock, Star, ChevronDown } from "lucide-react";
import Particles from "./Particles";

export default function Hero() {
  const { scrollY } = useScroll();
  
  // Real scroll-linked parallax zoom and vertical translation
  const bgY = useTransform(scrollY, [0, 1000], [0, 200]);
  const bgScale = useTransform(scrollY, [0, 1000], [1, 1.15]);
  const opacityFade = useTransform(scrollY, [0, 600], [1, 0]);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative w-full min-h-screen flex items-center overflow-hidden bg-black">
      {/* Background Image with Parallax & Zoom */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <Image
          src="/frontpage.jpg"
          alt="The 3 Storey Restaurant Ambiance"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Dark Overlays (60-70% overall darkening + left-side heavy gradient) */}
        <div className="absolute inset-0 bg-black/60 md:bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent md:block hidden" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/45" />
      </motion.div>

      {/* Floating Gold Particles Layer */}
      <Particles />

      {/* Hero Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16 relative z-20 flex items-center min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          
          {/* Glassmorphism Text Panel (Left side) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 xl:col-span-6 glass-panel rounded-3xl p-6 sm:p-10 md:p-12 relative overflow-hidden"
          >
            {/* Soft decorative glow inside the card */}
            <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-gold/10 blur-[80px]" />
            <div className="absolute -bottom-24 -right-24 w-48 h-48 rounded-full bg-gold/5 blur-[80px]" />

            <div className="relative z-10 space-y-6">
              
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-flex items-center space-x-2 bg-black/40 border border-gold/20 rounded-full px-4 py-1.5"
              >
                <div className="flex text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
                  ))}
                </div>
                <span className="text-[10px] sm:text-xs font-medium tracking-wider text-luxury-secondary uppercase">
                  4.9 Rating • 10,000+ Happy Guests
                </span>
              </motion.div>

              {/* Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                className="text-4xl sm:text-5xl md:text-6xl font-display font-light leading-[1.1] text-white"
              >
                Experience <br className="hidden sm:inline" />
                The Finest Dining at <br />
                <span className="gold-text-gradient font-bold drop-shadow-md">
                  The 3 Storey
                </span>
              </motion.h1>

              {/* Subheading */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-sm sm:text-base font-light text-luxury-secondary leading-relaxed"
              >
                Discover three unique dining experiences under one roof. From authentic Indian cuisine and modern café favorites to elegant fine dining, every visit at The 3 Storey is crafted to create unforgettable memories.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="flex flex-wrap gap-4 pt-2"
              >
                <button
                  onClick={() => scrollToSection("#reservation")}
                  className="inline-flex items-center space-x-2 px-7 py-3.5 rounded-full bg-gold hover:bg-gold-dark text-black font-semibold text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 shadow-lg shadow-gold/15 hover:shadow-gold/25 hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>🍽️ Book a Table</span>
                </button>
                
                <button
                  onClick={() => scrollToSection("#menu")}
                  className="inline-flex items-center space-x-2 px-7 py-3.5 rounded-full border border-white/20 hover:border-gold hover:text-gold text-white font-semibold text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 bg-white/5 hover:bg-gold/5 cursor-pointer"
                >
                  <span>📖 Explore Menu</span>
                </button>
              </motion.div>

              {/* Horizontal Divider */}
              <div className="h-[1px] bg-luxury-border/50 my-6" />

              {/* Additional Information */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.85 }}
                transition={{ delay: 0.9, duration: 0.8 }}
                className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-light text-luxury-secondary"
              >
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Multi-Cuisine</p>
                    <p className="text-[10px]">Premium Experience</p>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <Clock className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Open Daily</p>
                    <p className="text-[10px]">11:00 AM – 11:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <Star className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white font-display">Specialties</p>
                    <p className="text-[10px]">Dining & Events</p>
                  </div>
                </div>
              </motion.div>

            </div>
          </motion.div>

          {/* Empty right column on desktop to let the background image shine */}
          <div className="lg:col-span-5 xl:col-span-6 hidden lg:block" />

        </div>
      </div>

      {/* Downward Scroll Indicator */}
      <motion.div
        style={{ opacity: opacityFade }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        onClick={() => scrollToSection("#about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase text-luxury-secondary mb-2">
          Scroll Down
        </span>
        <div className="w-6 h-10 rounded-full border border-luxury-border flex items-center justify-center p-1">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 bg-gold rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
