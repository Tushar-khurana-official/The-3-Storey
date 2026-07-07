"use client";

import React, { useEffect, useState } from "react";
import { MessageSquare, Calendar, ArrowUp } from "lucide-react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";

export default function FloatingActions() {
  const [showButtons, setShowButtons] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      if (latest > 300) {
        setShowButtons(true);
      } else {
        setShowButtons(false);
      }
    });
  }, [scrollY]);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar at the top of the viewport */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gold origin-left z-50 shadow-md"
        style={{ scaleX }}
      />

      {/* Floating Action Buttons in bottom-right corner */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3 items-end">
        <AnimatePresence>
          {showButtons && (
            <>
              {/* Scroll to Top */}
              <motion.button
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 10 }}
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label="Scroll to top"
                className="w-11 h-11 rounded-full bg-luxury-card border border-luxury-border flex items-center justify-center text-luxury-text hover:text-gold hover:border-gold shadow-lg hover:shadow-gold/10 transition-all duration-300 cursor-pointer"
              >
                <ArrowUp className="w-5 h-5" />
              </motion.button>

              {/* Book Table Action Button */}
              <motion.button
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 10 }}
                transition={{ delay: 0.1 }}
                onClick={() => scrollToSection("#reservation")}
                aria-label="Quick Book Table"
                className="flex items-center space-x-2 px-4 py-2.5 rounded-full bg-gold hover:bg-gold-dark text-black font-semibold text-xs tracking-wider uppercase shadow-lg shadow-gold/20 hover:shadow-gold/30 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span className="hidden sm:inline">Book Table</span>
              </motion.button>
            </>
          )}
        </AnimatePresence>

        {/* WhatsApp Floating Button (Always Visible) */}
        <motion.a
          href="https://wa.me/919999999999?text=Hello%20The%203%20Storey%2C%20I%20would%20like%20to%20make%20a%20reservation."
          target="_blank"
          rel="noreferrer"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, type: "spring", stiffness: 200 }}
          className="w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
          aria-label="Chat on WhatsApp"
        >
          <MessageSquare className="w-6 h-6 fill-white" />
        </motion.a>
      </div>
    </>
  );
}
