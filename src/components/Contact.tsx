"use client";

import React from "react";
import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-black relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] text-gold font-medium block">
            Location & Hours
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-white">
            Connect With <span className="font-semibold gold-text-gradient">Us</span>
          </h2>
          <div className="w-20 h-[1.5px] bg-gold mx-auto mt-4" />
          <p className="text-sm font-light text-luxury-secondary leading-relaxed">
            Have questions about group bookings, custom menus, or private floor reservations? Reach out to us directly or drop by.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 glass-panel rounded-3xl p-8 sm:p-10 flex flex-col justify-between space-y-8 bg-luxury-card/20"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-display font-semibold text-white">
                The 3 Storey
              </h3>
              <p className="text-sm font-light text-luxury-secondary leading-relaxed">
                Experience gourmet multi-cuisine dining across three beautifully styled levels in the heart of the city.
              </p>

              {/* Info Items */}
              <div className="space-y-5">
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-luxury-card border border-luxury-border/60 flex items-center justify-center text-gold flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-white font-medium mb-0.5">Address</h4>
                    <p className="text-xs sm:text-sm font-light text-luxury-secondary">
                      123 Gourmet Boulevard, Floor 1-3, <br />
                      Downtown Culinary District, NY 10001
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-luxury-card border border-luxury-border/60 flex items-center justify-center text-gold flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-white font-medium mb-0.5">Phone Number</h4>
                    <p className="text-xs sm:text-sm font-light text-luxury-secondary hover:text-gold transition-colors">
                      <a href="tel:+15551234567">+1 (555) 123-4567</a>
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-luxury-card border border-luxury-border/60 flex items-center justify-center text-gold flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-white font-medium mb-0.5">Email Address</h4>
                    <p className="text-xs sm:text-sm font-light text-luxury-secondary hover:text-gold transition-colors">
                      <a href="mailto:reservations@the3storey.com">reservations@the3storey.com</a>
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-luxury-card border border-luxury-border/60 flex items-center justify-center text-gold flex-shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-wider text-white font-medium mb-0.5">Opening Hours</h4>
                    <p className="text-xs sm:text-sm font-light text-luxury-secondary">
                      Open Daily: 11:00 AM – 11:00 PM <br />
                      <span className="text-[10px] text-gold uppercase tracking-wider">Kitchen closes at 10:30 PM</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social & WhatsApp Buttons */}
            <div className="space-y-4 pt-4 border-t border-luxury-border/30">
              <a
                href="https://wa.me/919999999999?text=Hello%20The%203%20Storey%2C%20I%20would%20like%20to%20inquire%20about%20a%20reservation."
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center space-x-2.5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs tracking-wider uppercase transition-colors duration-300"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Chat via WhatsApp</span>
              </a>

              <div className="flex items-center justify-center space-x-4">
                <span className="text-xs font-light text-luxury-secondary uppercase tracking-widest">Follow Us:</span>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full border border-luxury-border hover:border-gold hover:text-gold transition-all duration-300 cursor-pointer"
                  aria-label="Instagram Link"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full border border-luxury-border hover:border-gold hover:text-gold transition-all duration-300 cursor-pointer"
                  aria-label="Facebook Link"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Map Embed Card */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 rounded-3xl overflow-hidden border border-luxury-border shadow-2xl relative min-h-[350px] lg:min-h-full"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.4282570053225!2d-73.9878531234567!3d40.75493092345678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="The 3 Storey Google Maps Location"
              className="absolute inset-0 w-full h-full"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
