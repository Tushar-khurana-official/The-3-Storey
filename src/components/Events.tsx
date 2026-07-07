"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays } from "lucide-react";

interface EventItem {
  id: string;
  name: string;
  image: string;
  description: string;
}

const events: EventItem[] = [
  {
    id: "birthday-parties",
    name: "Birthday Parties",
    image: "/images/event_dining.png",
    description: "Celebrate milestones with premium themed decors, customized catering, artisanal mocktails, and personalized dessert tables across our floor layouts.",
  },
  {
    id: "corporate-events",
    name: "Corporate Events",
    image: "/images/about_details.png",
    description: "Impress clients or reward teams with modern meeting spaces, high-speed connectivity, custom multi-course business lunches, and audio-visual setups.",
  },
  {
    id: "wedding-functions",
    name: "Wedding Functions",
    image: "/images/brand_rosegarden.png",
    description: "Transform your special day into a fairy tale at The Rose Garden. Featuring rooftop banquets, personalized gourmet menus, and flawless premium hospitality.",
  },
  {
    id: "anniversary-celebrations",
    name: "Anniversary Celebrations",
    image: "/images/event_dining.png",
    description: "Enjoy intimate candlelit settings, rose floral decorations, curated wine pairing menus, and live violin or acoustic performances.",
  },
  {
    id: "private-dining",
    name: "Private Dining",
    image: "/images/brand_indian.png",
    description: "Exclusive floor bookings for VIP family gatherings or executive meetings. Includes tailored menus, premium butler service, and ultimate privacy.",
  },
];

export default function Events() {
  const handleEventBooking = (eventName: string) => {
    const element = document.querySelector("#reservation");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      const event = new CustomEvent("selectEventPackage", { detail: eventName });
      window.dispatchEvent(event);
    }
  };

  return (
    <section id="events" className="py-24 bg-black border-b border-luxury-border/30 relative overflow-hidden">
      {/* Decorative ambient light */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] text-gold font-medium block">
            Special Occasions
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-white">
            Events & <span className="font-semibold gold-text-gradient">Celebrations</span>
          </h2>
          <div className="w-20 h-[1.5px] bg-gold mx-auto mt-4" />
          <p className="text-sm font-light text-luxury-secondary leading-relaxed">
            Host your next landmark occasion at The 3 Storey. We provide bespoke decoration, curated menus, and outstanding hospitality to make your gatherings truly unforgettable.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((evt, idx) => (
            <motion.div
              key={evt.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group glass-card rounded-2xl overflow-hidden flex flex-col h-full bg-luxury-card/25"
            >
              {/* Event Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-luxury-border/30">
                <Image
                  src={evt.image}
                  alt={evt.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Event Content */}
              <div className="p-6 sm:p-8 flex flex-col flex-grow space-y-4">
                <h3 className="text-xl font-display font-medium text-white group-hover:text-gold transition-colors duration-300">
                  {evt.name}
                </h3>
                <p className="text-xs sm:text-sm font-light text-luxury-secondary leading-relaxed flex-grow">
                  {evt.description}
                </p>

                {/* Booking button */}
                <div className="pt-2">
                  <button
                    onClick={() => handleEventBooking(evt.name)}
                    className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl border border-luxury-border hover:border-gold hover:bg-gold hover:text-black text-luxury-text hover:text-black text-xs tracking-wider uppercase font-semibold transition-all duration-300 cursor-pointer"
                  >
                    <span className="flex items-center space-x-2">
                      <CalendarDays className="w-4 h-4" />
                      <span>Book Now</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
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
