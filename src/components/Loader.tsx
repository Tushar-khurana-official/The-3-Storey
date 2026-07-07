"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mimic assets loading and allow showing the animation
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0a0a]"
        >
          <div className="text-center px-4">
            {/* Small Badge */}
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 0.7, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-xs uppercase tracking-[0.25em] text-gold mb-3 block"
            >
              Welcome to Luxury
            </motion.span>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
              className="text-4xl md:text-6xl font-display font-light tracking-[0.15em] mb-4"
            >
              THE <span className="gold-text-gradient font-medium">3 STOREY</span>
            </motion.h1>

            {/* Animated Divider */}
            <div className="w-24 h-[1px] bg-luxury-border mx-auto my-4 overflow-hidden relative">
              <motion.div
                initial={{ left: "-100%" }}
                animate={{ left: "100%" }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 bottom-0 w-1/2 bg-gold"
              />
            </div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 0.6, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="text-xs md:text-sm tracking-[0.2em] font-light text-luxury-secondary"
            >
              THREE FLOORS • THREE EXPERIENCES • ONE DESTINATION
            </motion.p>
          </div>

          {/* Absolute Background Lighting Effect */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)] pointer-events-none" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
