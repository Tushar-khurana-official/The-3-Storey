"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, ShieldCheck, Heart, Users } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

const stats = [
  {
    icon: <Users className="w-6 h-6 text-gold" />,
    value: 10000,
    suffix: "+",
    label: "Happy Customers",
  },
  {
    icon: <Award className="w-6 h-6 text-gold" />,
    value: 3,
    suffix: "",
    label: "Premium Brands",
  },
  {
    icon: <Heart className="w-6 h-6 text-gold" />,
    value: 100,
    suffix: "+",
    label: "Signature Dishes",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-gold" />,
    value: 5,
    suffix: "-Star",
    label: "Customer Experience",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-luxury-bg border-b border-luxury-border/30 relative overflow-hidden">
      {/* Decorative ambient lights */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Premium Framing Image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            {/* Background Decorative Gold Frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border border-gold/30 rounded-2xl pointer-events-none hidden sm:block translate-x-2 translate-y-2 transition-transform duration-500 hover:translate-x-0 hover:translate-y-0" />
            
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-square shadow-2xl border border-luxury-border">
              <Image
                src="/images/about_details.png"
                alt="Chef plating luxury gourmet food"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Float Small overlay tag */}
            <div className="absolute -bottom-6 -right-4 bg-luxury-card border border-gold/20 rounded-2xl p-4 shadow-xl glass-panel hidden sm:block">
              <p className="text-gold font-display font-medium text-lg leading-tight">100% Fresh</p>
              <p className="text-[10px] uppercase tracking-wider text-luxury-secondary">Ingredients Daily</p>
            </div>
          </motion.div>

          {/* Right Column: Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-[0.2em] text-gold font-medium block">
                Who We Are
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light leading-tight text-luxury-text">
                Three Floors. <br />
                Three Experiences. <br />
                <span className="font-semibold gold-text-gradient">One Destination.</span>
              </h2>
              <div className="w-20 h-[1.5px] bg-gold mt-4" />
            </div>

            <p className="text-sm sm:text-base font-light text-luxury-secondary leading-relaxed">
              The 3 Storey is designed to provide guests with three different dining experiences under one roof. Whether you&apos;re enjoying a family dinner, a romantic evening, or a casual café outing, every floor offers its own unique atmosphere, carefully crafted menu, and exceptional hospitality.
            </p>

            {/* Statistics Grid */}
            <div className="grid grid-cols-2 gap-6 sm:gap-8 pt-4">
              {stats.map((stat, i) => (
                <div key={i} className="flex space-x-3.5 items-start">
                  <div className="p-2.5 rounded-xl bg-luxury-card border border-luxury-border/50 flex-shrink-0">
                    {stat.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-display text-white font-medium">
                      <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    </h3>
                    <p className="text-xs text-luxury-secondary font-light tracking-wide uppercase mt-1">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
