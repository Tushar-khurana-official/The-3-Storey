"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

const brands = [
  {
    id: "shudh-spicy",
    name: "Shudh Spicy",
    tagline: "Pure Taste, Pure Happiness.",
    floor: "First Floor (1st)",
    image: "/images/brand_indian.png",
    type: "Traditional Indian Cuisine",
    description: "Experience authentic Indian dining with recipes passed down through generations. Offering a rich array of traditional North Indian, South Indian, Tandoori, and pure vegetarian meals.",
    tags: ["North Indian", "South Indian", "Tandoori", "Pure Veg"],
    btnText: "Explore Indian Menu",
    targetSection: "#menu",
    filterVal: "Indian",
  },
  {
    id: "khana-bistro",
    name: "Khana Bistro",
    tagline: "Good Food. Great Mood.",
    floor: "Second Floor (2nd)",
    image: "/images/brand_bistro.png",
    type: "Modern Café & Bistro",
    description: "A trendy café setting serving contemporary favorites. Relax with artisanal coffee, signature continental dishes, Italian pasta, wok-tossed Chinese, and decadent desserts.",
    tags: ["Chinese", "Italian", "Continental", "Coffee & Desserts"],
    btnText: "View Bistro Menu",
    targetSection: "#menu",
    filterVal: "Continental",
  },
  {
    id: "the-rose-garden",
    name: "The Rose Garden",
    tagline: "Luxury Meets Taste.",
    floor: "Third Floor (3rd - Rooftop)",
    image: "/images/brand_rosegarden.png",
    type: "Premium Fine Dining",
    description: "Our signature luxury dining hall designed for life's special moments. Ideal for romantic candle light dinners, elegant family get-togethers, and exclusive private celebrations.",
    tags: ["Romantic Dinner", "Family Dining", "Luxury Experience", "Private Dining"],
    btnText: "Reserve a Table",
    targetSection: "#reservation",
    filterVal: "The Rose Garden",
  },
];

export default function Restaurants() {
  const handleAction = (target: string, filterVal: string) => {
    const element = document.querySelector(target);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });

      // Custom event or logic to pass filters to menu / reservation components
      if (target === "#menu") {
        const event = new CustomEvent("setMenuCategory", { detail: filterVal });
        window.dispatchEvent(event);
      } else if (target === "#reservation") {
        const event = new CustomEvent("setReservationBrand", { detail: filterVal });
        window.dispatchEvent(event);
      }
    }
  };

  return (
    <section id="restaurants" className="py-24 bg-black border-b border-luxury-border/30 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-10 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] text-gold font-medium block">
            Three Floors • Three Experiences
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-white">
            Discover Our <span className="font-semibold gold-text-gradient">Restaurants</span>
          </h2>
          <div className="w-20 h-[1.5px] bg-gold mx-auto mt-4" />
          <p className="text-sm font-light text-luxury-secondary leading-relaxed">
            Every floor at The 3 Storey tells a different culinary story. Immerse yourself in the unique design and meticulously curated menu of each premium space.
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {brands.map((brand, idx) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group glass-card rounded-2xl overflow-hidden flex flex-col h-full bg-luxury-card/30"
            >
              {/* Image Section */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-luxury-border/30">
                <Image
                  src={brand.image}
                  alt={brand.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Floor Badge */}
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md border border-gold/30 rounded-full px-3.5 py-1 text-[10px] uppercase tracking-wider text-gold font-medium">
                  {brand.floor}
                </div>
              </div>

              {/* Brand Content */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow space-y-5">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest text-gold font-medium block">
                    {brand.type}
                  </span>
                  <h3 className="text-2xl font-display font-medium text-white group-hover:text-gold transition-colors duration-300">
                    {brand.name}
                  </h3>
                  <p className="text-xs italic text-luxury-secondary font-light">
                    &ldquo;{brand.tagline}&rdquo;
                  </p>
                </div>

                <p className="text-sm font-light text-luxury-secondary leading-relaxed flex-grow">
                  {brand.description}
                </p>

                {/* Brand Tag Badges */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {brand.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] uppercase tracking-wider bg-luxury-bg border border-luxury-border text-luxury-secondary rounded-md px-2.5 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action CTA Button */}
                <div className="pt-4">
                  <button
                    onClick={() => handleAction(brand.targetSection, brand.filterVal)}
                    className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-xl border border-gold/30 hover:border-gold hover:bg-gold hover:text-black text-gold text-xs tracking-wider uppercase font-semibold transition-all duration-300 cursor-pointer"
                  >
                    <span>{brand.btnText}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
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
