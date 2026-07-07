"use client";

import React, { useState } from "react";
import { Utensils, Send, Check } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-black/90 border-t border-luxury-border text-luxury-secondary relative overflow-hidden pt-16 pb-8">
      {/* Background Lighting Accent */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[radial-gradient(circle_at_bottom_right,rgba(212,175,55,0.06)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-[radial-gradient(circle_at_top_left,rgba(212,175,55,0.04)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div>
            <a href="#home" className="flex items-center space-x-2 mb-5 group">
              <div className="w-10 h-10 rounded-full border border-gold flex items-center justify-center bg-black/40 group-hover:border-gold-light transition-all duration-300">
                <Utensils className="w-5 h-5 text-gold" />
              </div>
              <span className="text-xl font-display font-light tracking-[0.1em] text-white">
                THE <span className="gold-text-gradient font-semibold">3 STOREY</span>
              </span>
            </a>
            <p className="text-sm font-light leading-relaxed mb-6">
              Three Floors. Three Experiences. One Destination. Offering premium dining across Shudh Spicy, Khana Bistro, and The Rose Garden fine dining spaces.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-luxury-border flex items-center justify-center text-luxury-secondary hover:text-gold hover:border-gold transition-all duration-300 cursor-pointer"
                aria-label="Instagram Link"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-luxury-border flex items-center justify-center text-luxury-secondary hover:text-gold hover:border-gold transition-all duration-300 cursor-pointer"
                aria-label="Facebook Link"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-sm font-semibold tracking-widest uppercase mb-5 border-l-2 border-gold pl-3">
              Explore
            </h3>
            <ul className="space-y-3 text-sm font-light">
              {[
                { name: "Home", href: "#home" },
                { name: "About Us", href: "#about" },
                { name: "Our Brands", href: "#restaurants" },
                { name: "Featured Menu", href: "#menu" },
                { name: "Gallery", href: "#gallery" },
                { name: "Book A Table", href: "#reservation" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-gold transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Dining Brands */}
          <div>
            <h3 className="text-white text-sm font-semibold tracking-widest uppercase mb-5 border-l-2 border-gold pl-3">
              Dining Brands
            </h3>
            <ul className="space-y-4 text-sm">
              <li>
                <h4 className="text-white font-medium mb-1">Shudh Spicy</h4>
                <p className="text-xs text-luxury-secondary font-light">Traditional Indian Cuisine (Floor 1)</p>
              </li>
              <li>
                <h4 className="text-white font-medium mb-1">Khana Bistro</h4>
                <p className="text-xs text-luxury-secondary font-light">Modern Café & Chinese/Continental (Floor 2)</p>
              </li>
              <li>
                <h4 className="text-white font-medium mb-1">The Rose Garden</h4>
                <p className="text-xs text-luxury-secondary font-light">Premium Fine Dining (Floor 3)</p>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white text-sm font-semibold tracking-widest uppercase mb-5 border-l-2 border-gold pl-3">
              Newsletter
            </h3>
            <p className="text-sm font-light mb-4 leading-relaxed">
              Subscribe to receive updates on menu specials, wine tasting events, and private dining bookings.
            </p>
            <form onSubmit={handleSubscribe} className="relative mt-2">
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-luxury-card border border-luxury-border rounded-full py-3 pl-5 pr-12 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-gold transition-all duration-300"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 bg-gold hover:bg-gold-dark text-black rounded-full px-4 flex items-center justify-center transition-all duration-300 cursor-pointer"
                aria-label="Subscribe"
              >
                {subscribed ? <Check className="w-4 h-4" /> : <Send className="w-4 h-4" />}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-luxury-border/40 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-light">
          <p className="mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} The 3 Storey. All rights reserved. Crafted for an unforgettable dining experience.
          </p>
          <div className="flex space-x-6">
            <a href="#about" className="hover:text-gold transition-colors duration-300">Privacy Policy</a>
            <a href="#about" className="hover:text-gold transition-colors duration-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
