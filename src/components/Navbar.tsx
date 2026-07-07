"use client";

import React, { useState, useEffect } from "react";
import { useScrollPosition } from "@/hooks/useScrollPosition";
import { Menu, X, Sun, Moon, Utensils } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Restaurants", href: "#restaurants" },
  { name: "Menu", href: "#menu" },
  { name: "Gallery", href: "#gallery" },
  { name: "Events", href: "#events" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);
  const scrollY = useScrollPosition();
  const isScrolled = scrollY > 50;

  // Initialize theme from storage/prefers-color-scheme
  useEffect(() => {
    const isLight = localStorage.getItem("theme") === "light";
    setIsLightMode(isLight);
    if (isLight) {
      document.documentElement.classList.add("light-mode");
    } else {
      document.documentElement.classList.remove("light-mode");
    }
  }, []);

  const toggleTheme = () => {
    const nextMode = !isLightMode;
    setIsLightMode(nextMode);
    if (nextMode) {
      document.documentElement.classList.add("light-mode");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light-mode");
      localStorage.setItem("theme", "dark");
    }
  };

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? "glass-panel py-3 shadow-lg"
            : "bg-transparent py-5 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 rounded-full border border-gold flex items-center justify-center bg-black/40 group-hover:border-gold-light transition-all duration-300">
                <Utensils className="w-5 h-5 text-gold group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="text-xl md:text-2xl font-display font-light tracking-[0.1em] text-luxury-text">
                THE <span className="gold-text-gradient font-semibold">3 STOREY</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="text-sm font-medium tracking-wider uppercase text-luxury-text hover:text-gold transition-colors duration-300 relative py-2 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Action Buttons */}
            <div className="hidden lg:flex items-center space-x-6">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                aria-label="Toggle dark/light theme"
                className="p-2 rounded-full border border-luxury-border text-luxury-text hover:text-gold hover:border-gold transition-all duration-300 cursor-pointer"
              >
                {isLightMode ? (
                  <Moon className="w-4 h-4" />
                ) : (
                  <Sun className="w-4 h-4" />
                )}
              </button>

              {/* Book Table Button */}
              <a
                href="#reservation"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick("#reservation");
                }}
                className="px-6 py-2.5 rounded-full border border-gold bg-gold/10 hover:bg-gold text-gold hover:text-black font-semibold text-xs tracking-widest uppercase transition-all duration-300 animate-gold-glow cursor-pointer"
              >
                Book Table
              </a>
            </div>

            {/* Mobile Control Panel */}
            <div className="flex lg:hidden items-center space-x-4">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="p-2 rounded-full border border-luxury-border text-luxury-text hover:text-gold transition-all duration-300 cursor-pointer"
              >
                {isLightMode ? <Moon className="w-4.5 h-4.5" /> : <Sun className="w-4.5 h-4.5" />}
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle menu"
                className="p-2 text-luxury-text hover:text-gold transition-colors duration-300 cursor-pointer"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[70px] z-30 glass-panel shadow-2xl py-6 px-4 lg:hidden"
          >
            <div className="flex flex-col space-y-4 items-center">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="text-base font-semibold tracking-widest uppercase text-luxury-text hover:text-gold transition-colors py-2"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#reservation"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick("#reservation");
                }}
                className="w-full text-center px-6 py-3 rounded-full border border-gold bg-gold hover:bg-gold-dark text-black font-semibold text-sm tracking-widest uppercase transition-all duration-300"
              >
                Book Table
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
