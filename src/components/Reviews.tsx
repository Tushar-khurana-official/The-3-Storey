"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

interface Review {
  id: number;
  name: string;
  role: string;
  rating: number;
  content: string;
  avatarChar: string;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "Sophia Laurent",
    role: "Food Connoisseur",
    rating: 5,
    content: "The 3 Storey is an absolute masterpiece! We held our anniversary dinner at The Rose Garden on the top floor and it felt like dining in a Michelin-starred European bistro. The attention to detail and hospitality was unmatched.",
    avatarChar: "S",
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    role: "Gourmet Critic",
    rating: 5,
    content: "Shudh Spicy on the first floor serves the most authentic Indian cuisine I have tasted in a long time. The tandoori platter had incredible smoky flavor and the slow-cooked dal makhani was exceptionally rich.",
    avatarChar: "R",
  },
  {
    id: 3,
    name: "Amanda Miller",
    role: "Lifestyle Blogger",
    rating: 5,
    content: "Khana Bistro is my favorite café spot now! The truffle pasta was creamy perfection and the molten chocolate lava cake was heaven in a bowl. The glassmorphic design and upbeat vibe make it great for catching up with friends.",
    avatarChar: "A",
  },
  {
    id: 4,
    name: "Vikram Malhotra",
    role: "Tech Entrepreneur",
    rating: 5,
    content: "We organized a corporate private dining event on the rooftop and the planning was seamless. Premium sound setups, stunning lighting, and the multi-cuisine options meant everyone left happy. A solid 5-star experience.",
    avatarChar: "V",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-black border-b border-luxury-border/30 relative overflow-hidden">
      {/* Background glow lights */}
      <div className="absolute top-10 right-0 w-80 h-80 bg-gold/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] text-gold font-medium block">
            Guest Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-white">
            What Our Guests <span className="font-semibold gold-text-gradient">Say</span>
          </h2>
          <div className="w-20 h-[1.5px] bg-gold mx-auto mt-4" />
          <p className="text-sm font-light text-luxury-secondary leading-relaxed">
            We are honored to host food critics, families, and luxury seekers daily. Read about their dining journeys across our three levels.
          </p>
        </div>

        {/* Carousel Slider */}
        <div className="max-w-4xl mx-auto px-4 pb-12">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
            }}
            className="reviews-swiper !pb-14"
          >
            {reviews.map((review) => (
              <SwiperSlide key={review.id} className="h-auto">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="glass-card rounded-3xl p-8 flex flex-col h-full bg-luxury-card/30 border border-luxury-border/50 relative overflow-hidden"
                >
                  {/* Quote Icon */}
                  <Quote className="absolute top-6 right-8 w-10 h-10 text-gold/10" />

                  {/* Rating Stars */}
                  <div className="flex text-gold mb-5">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>

                  {/* Review Content */}
                  <p className="text-sm font-light text-luxury-secondary leading-relaxed flex-grow italic mb-6">
                    &ldquo;{review.content}&rdquo;
                  </p>

                  {/* Customer Info */}
                  <div className="flex items-center space-x-4 border-t border-luxury-border/30 pt-5">
                    <div className="w-11 h-11 rounded-full border border-gold/40 bg-gold/10 flex items-center justify-center text-gold font-display font-medium text-lg">
                      {review.avatarChar}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        {review.name}
                      </h4>
                      <p className="text-xs text-luxury-secondary font-light">
                        {review.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
}
