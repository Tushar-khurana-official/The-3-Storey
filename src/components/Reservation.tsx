"use client";

import React, { useState, useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, Clock, Users, Utensils, MessageSquare, Mail, Phone, User, CheckCircle2, X } from "lucide-react";

interface ReservationInput {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  restaurant: string;
  specialRequest: string;
}

export default function Reservation() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState<ReservationInput | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReservationInput>({
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      date: "",
      time: "",
      guests: 2,
      restaurant: "Shudh Spicy (Floor 1)",
      specialRequest: "",
    },
  });

  // Listen to cross-component triggers
  useEffect(() => {
    const handleSetBrand = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        let brandName = customEvent.detail;
        if (brandName === "Shudh Spicy") {
          setValue("restaurant", "Shudh Spicy (Floor 1)");
        } else if (brandName === "Khana Bistro") {
          setValue("restaurant", "Khana Bistro (Floor 2)");
        } else if (brandName === "The Rose Garden") {
          setValue("restaurant", "The Rose Garden (Floor 3)");
        }
      }
    };

    const handlePreOrder = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setValue("specialRequest", `I would like to pre-order: ${customEvent.detail}`);
      }
    };

    const handleEventPackage = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setValue("specialRequest", `Interested in booking for: ${customEvent.detail}`);
        // Default to The Rose Garden for events
        setValue("restaurant", "The Rose Garden (Floor 3)");
      }
    };

    window.addEventListener("setReservationBrand", handleSetBrand);
    window.addEventListener("preOrderDish", handlePreOrder);
    window.addEventListener("selectEventPackage", handleEventPackage);

    return () => {
      window.removeEventListener("setReservationBrand", handleSetBrand);
      window.removeEventListener("preOrderDish", handlePreOrder);
      window.removeEventListener("selectEventPackage", handleEventPackage);
    };
  }, [setValue]);

  const onSubmit: SubmitHandler<ReservationInput> = async (data) => {
    // Mimic API post delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSubmittedData(data);
    setIsSuccess(true);
    reset();
  };

  return (
    <section id="reservation" className="py-24 bg-luxury-bg border-b border-luxury-border/30 relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/3 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] text-gold font-medium block">
            Table Reservations
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-white">
            Reserve Your <span className="font-semibold gold-text-gradient">Table</span>
          </h2>
          <div className="w-20 h-[1.5px] bg-gold mx-auto mt-4" />
          <p className="text-sm font-light text-luxury-secondary leading-relaxed">
            Experience our gourmet hospitality. Reserve your table below, and we will prepare a culinary journey tailored to your preferences.
          </p>
        </div>

        {/* Booking Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="glass-panel rounded-3xl p-6 sm:p-10 md:p-12 relative overflow-hidden bg-luxury-card/20"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Name */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-white uppercase tracking-wider flex items-center space-x-1.5">
                  <User className="w-3.5 h-3.5 text-gold" />
                  <span>Full Name</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. John Doe"
                  {...register("name", { required: "Name is required" })}
                  className={`w-full bg-black/40 border rounded-xl py-3 px-4 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-gold transition-all ${
                    errors.name ? "border-red-500/50" : "border-luxury-border"
                  }`}
                />
                {errors.name && (
                  <p className="text-[10px] text-red-400 font-light">{errors.name.message}</p>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-white uppercase tracking-wider flex items-center space-x-1.5">
                  <Phone className="w-3.5 h-3.5 text-gold" />
                  <span>Phone Number</span>
                </label>
                <input
                  type="tel"
                  placeholder="e.g. +1 555-0199"
                  {...register("phone", {
                    required: "Phone is required",
                    pattern: {
                      value: /^[+]?[0-9\s-]{7,15}$/,
                      message: "Invalid phone number format",
                    },
                  })}
                  className={`w-full bg-black/40 border rounded-xl py-3 px-4 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-gold transition-all ${
                    errors.phone ? "border-red-500/50" : "border-luxury-border"
                  }`}
                />
                {errors.phone && (
                  <p className="text-[10px] text-red-400 font-light">{errors.phone.message}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-white uppercase tracking-wider flex items-center space-x-1.5">
                  <Mail className="w-3.5 h-3.5 text-gold" />
                  <span>Email Address</span>
                </label>
                <input
                  type="email"
                  placeholder="e.g. john@example.com"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Invalid email address",
                    },
                  })}
                  className={`w-full bg-black/40 border rounded-xl py-3 px-4 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-gold transition-all ${
                    errors.email ? "border-red-500/50" : "border-luxury-border"
                  }`}
                />
                {errors.email && (
                  <p className="text-[10px] text-red-400 font-light">{errors.email.message}</p>
                )}
              </div>

              {/* Guests */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-white uppercase tracking-wider flex items-center space-x-1.5">
                  <Users className="w-3.5 h-3.5 text-gold" />
                  <span>Number of Guests</span>
                </label>
                <select
                  {...register("guests", { valueAsNumber: true })}
                  className="w-full bg-[#1b1b1b] border border-luxury-border rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-gold transition-all"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-white uppercase tracking-wider flex items-center space-x-1.5">
                  <CalendarDays className="w-3.5 h-3.5 text-gold" />
                  <span>Select Date</span>
                </label>
                <input
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  {...register("date", { required: "Date is required" })}
                  className={`w-full bg-[#1b1b1b] border rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-gold transition-all ${
                    errors.date ? "border-red-500/50" : "border-luxury-border"
                  }`}
                />
                {errors.date && (
                  <p className="text-[10px] text-red-400 font-light">{errors.date.message}</p>
                )}
              </div>

              {/* Time */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-white uppercase tracking-wider flex items-center space-x-1.5">
                  <Clock className="w-3.5 h-3.5 text-gold" />
                  <span>Select Time</span>
                </label>
                <select
                  {...register("time", { required: "Time is required" })}
                  className={`w-full bg-[#1b1b1b] border rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-gold transition-all ${
                    errors.time ? "border-red-500/50" : "border-luxury-border"
                  }`}
                >
                  <option value="">Choose slot...</option>
                  {/* Lunch slots */}
                  <option value="11:30 AM">11:30 AM (Lunch)</option>
                  <option value="12:00 PM">12:00 PM (Lunch)</option>
                  <option value="01:00 PM">01:00 PM (Lunch)</option>
                  <option value="02:00 PM">02:00 PM (Lunch)</option>
                  <option value="03:00 PM">03:00 PM (Lunch)</option>
                  {/* Dinner slots */}
                  <option value="07:00 PM">07:00 PM (Dinner)</option>
                  <option value="07:30 PM">07:30 PM (Dinner)</option>
                  <option value="08:00 PM">08:00 PM (Dinner)</option>
                  <option value="08:30 PM">08:30 PM (Dinner)</option>
                  <option value="09:00 PM">09:00 PM (Dinner)</option>
                  <option value="09:30 PM">09:30 PM (Dinner)</option>
                  <option value="10:00 PM">10:00 PM (Dinner)</option>
                </select>
                {errors.time && (
                  <p className="text-[10px] text-red-400 font-light">{errors.time.message}</p>
                )}
              </div>

              {/* Restaurant Selection */}
              <div className="space-y-2 sm:col-span-2">
                <label className="text-xs font-semibold text-white uppercase tracking-wider flex items-center space-x-1.5">
                  <Utensils className="w-3.5 h-3.5 text-gold" />
                  <span>Select Dining Brand / Floor</span>
                </label>
                <select
                  {...register("restaurant")}
                  className="w-full bg-[#1b1b1b] border border-luxury-border rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-gold transition-all"
                >
                  <option value="Shudh Spicy (Floor 1)">Shudh Spicy - Traditional Indian Cuisine (Floor 1)</option>
                  <option value="Khana Bistro (Floor 2)">Khana Bistro - Modern Café & fusion (Floor 2)</option>
                  <option value="The Rose Garden (Floor 3)">The Rose Garden - Premium Fine Dining (Floor 3)</option>
                </select>
              </div>

              {/* Special Request */}
              <div className="space-y-2 sm:col-span-2">
                <label className="text-xs font-semibold text-white uppercase tracking-wider flex items-center space-x-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-gold" />
                  <span>Special Request / Pre-order / Celebration info</span>
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about food allergies, celebration decors, or specific seating choices..."
                  {...register("specialRequest")}
                  className="w-full bg-black/40 border border-luxury-border rounded-xl py-3 px-4 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-gold transition-all"
                />
              </div>

            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gold hover:bg-gold-dark disabled:bg-gold/50 text-black py-4 rounded-xl font-semibold text-sm tracking-widest uppercase transition-all duration-300 shadow-lg shadow-gold/15 cursor-pointer"
              >
                {isSubmitting ? "Processing Reservation..." : "Reserve Your Table"}
              </button>
            </div>
          </form>
        </motion.div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {isSuccess && submittedData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass-panel max-w-md w-full rounded-3xl p-8 relative border border-gold/30 bg-[#161616]"
            >
              <button
                onClick={() => setIsSuccess(false)}
                className="absolute top-4 right-4 text-luxury-secondary hover:text-white"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-gold" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-display font-medium text-white">
                    Reservation Confirmed!
                  </h3>
                  <p className="text-xs text-gold uppercase tracking-wider">
                    {submittedData.restaurant}
                  </p>
                </div>

                <div className="border-t border-b border-luxury-border/30 py-4 text-sm font-light text-luxury-secondary space-y-1.5 text-left">
                  <p><span className="font-semibold text-white">Guest Name:</span> {submittedData.name}</p>
                  <p><span className="font-semibold text-white">Date:</span> {submittedData.date}</p>
                  <p><span className="font-semibold text-white">Time slot:</span> {submittedData.time}</p>
                  <p><span className="font-semibold text-white">Party size:</span> {submittedData.guests} guests</p>
                  {submittedData.specialRequest && (
                    <p className="line-clamp-2 italic text-xs text-zinc-500">
                      &ldquo;{submittedData.specialRequest}&rdquo;
                    </p>
                  )}
                </div>

                <p className="text-xs text-luxury-secondary leading-relaxed">
                  A verification email has been dispatched to <span className="font-medium text-white">{submittedData.email}</span>. We look forward to welcome you to The 3 Storey!
                </p>

                <button
                  onClick={() => setIsSuccess(false)}
                  className="w-full py-3 rounded-xl border border-gold bg-gold hover:bg-gold-dark text-black font-semibold text-xs tracking-wider uppercase transition-colors cursor-pointer"
                >
                  Wonderful
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
