"use client";

import React from "react";
import { motion } from "framer-motion";
import { Leaf, ChefHat, Gem, Smile, Music, Zap, Sparkles, Crown } from "lucide-react";

const features = [
  {
    icon: <Leaf className="w-8 h-8 text-gold" />,
    title: "Fresh Ingredients",
    description: "Sourced daily from organic farms and trusted local purveyors to ensure peak flavor.",
  },
  {
    icon: <ChefHat className="w-8 h-8 text-gold" />,
    title: "Expert Chefs",
    description: "Our culinary masters curate each recipe, merging traditional techniques with modern art.",
  },
  {
    icon: <Gem className="w-8 h-8 text-gold" />,
    title: "Luxury Interiors",
    description: "Elegant layout, crystal chandeliers, gold accents, and custom ambient lighting.",
  },
  {
    icon: <Smile className="w-8 h-8 text-gold" />,
    title: "Family Friendly",
    description: "Dedicated spaces and custom menu offerings to ensure a memorable meal for all generations.",
  },
  {
    icon: <Music className="w-8 h-8 text-gold" />,
    title: "Live Music",
    description: "Unwind on weekends with soulful acoustic acts, smooth jazz, and gentle melodies.",
  },
  {
    icon: <Zap className="w-8 h-8 text-gold" />,
    title: "Fast Service",
    description: "Attentive, swift service that respects your time while maintaining five-star standards.",
  },
  {
    icon: <Sparkles className="w-8 h-8 text-gold" />,
    title: "100% Hygiene",
    description: "Strict safety audits, pristine sanitization, and state-of-the-art kitchen facilities.",
  },
  {
    icon: <Crown className="w-8 h-8 text-gold" />,
    title: "Premium Hospitality",
    description: "A warm, personalized welcome and service excellence from the door to your table.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-black border-b border-luxury-border/30 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-gold/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] text-gold font-medium block">
            The Gold Standard
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-white">
            Why Choose <span className="font-semibold gold-text-gradient">The 3 Storey</span>
          </h2>
          <div className="w-20 h-[1.5px] bg-gold mx-auto mt-4" />
          <p className="text-sm font-light text-luxury-secondary leading-relaxed">
            We strive to elevate every aspect of your dining experience. Discover the elements that define our commitment to premium hospitality.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group glass-card rounded-2xl p-6 sm:p-8 flex flex-col space-y-4 bg-luxury-card/20 border border-luxury-border/40 hover:border-gold/30 hover:bg-gold/5"
            >
              {/* Icon container */}
              <div className="w-14 h-14 rounded-2xl bg-luxury-bg border border-luxury-border/80 flex items-center justify-center group-hover:border-gold group-hover:scale-105 transition-all duration-300 shadow-md">
                {feature.icon}
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-white group-hover:text-gold transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-xs text-luxury-secondary font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
