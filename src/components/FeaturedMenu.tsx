"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  categories: string[]; // can belong to multiple categories (e.g. Indian & Main Course)
}

const menuItems: MenuItem[] = [
  {
    id: "tandoori-platter",
    name: "Tandoori Kebab Platter",
    description: "Smoky tandoori seekh kebabs, marinated paneer tikka, and tandoori chicken served with mint chutney.",
    price: 18.0,
    image: "/images/dish_tandoori.png",
    categories: ["Starters", "Indian"],
  },
  {
    id: "truffle-fries",
    name: "Truffle Parmesan Fries",
    description: "Crispy golden hand-cut potatoes tossed in aromatic white truffle oil, rosemary, and aged parmesan.",
    price: 12.0,
    image: "/images/brand_bistro.png",
    categories: ["Starters", "Continental"],
  },
  {
    id: "butter-chicken",
    name: "Classic Butter Chicken",
    description: "Tender tandoori chicken tikka pieces simmered in a rich, buttery, spiced tomato gravy.",
    price: 22.0,
    image: "/images/brand_indian.png",
    categories: ["Indian", "Main Course"],
  },
  {
    id: "dal-makhani",
    name: "Slow-Cooked Dal Makhani",
    description: "Black lentils slow-cooked overnight with spices, finished with fresh churning butter and cream.",
    price: 18.0,
    image: "/images/brand_indian.png",
    categories: ["Indian", "Main Course"],
  },
  {
    id: "dimsum-platter",
    name: "Gourmet Dim Sum Platter",
    description: "Steamed crystal dumplings filled with water chestnut, wild mushrooms, and fresh garden greens.",
    price: 15.0,
    image: "/images/about_details.png",
    categories: ["Starters", "Chinese"],
  },
  {
    id: "schezwan-noodles",
    name: "Schezwan Wok Noodles",
    description: "Stir-fried wheat noodles tossed in a spicy, fiery Schezwan paste with crisp julienned vegetables.",
    price: 16.0,
    image: "/images/brand_bistro.png",
    categories: ["Chinese"],
  },
  {
    id: "truffle-pasta",
    name: "Wild Mushroom Tagliatelle",
    description: "Tagliatelle pasta tossed with sautéed wild porcini mushrooms, finished with heavy cream and white truffle essence.",
    price: 24.0,
    image: "/images/brand_bistro.png",
    categories: ["Italian", "Main Course"],
  },
  {
    id: "margherita-pizza",
    name: "Wood-Fired Margherita",
    description: "Traditional sourdough crust topped with San Marzano tomato sauce, fresh buffalo mozzarella, and basil.",
    price: 19.0,
    image: "/images/brand_bistro.png",
    categories: ["Italian", "Continental"],
  },
  {
    id: "grilled-salmon",
    name: "Grilled Atlantic Salmon",
    description: "Crispy-skin salmon fillet served with whipped garlic potatoes, steamed asparagus, and lemon butter sauce.",
    price: 32.0,
    image: "/images/about_details.png",
    categories: ["Continental", "Main Course"],
  },
  {
    id: "rasmalai",
    name: "Saffron Rasmalai Rosette",
    description: "Soft cottage cheese dumplings soaked in saffron-infused sweetened milk, topped with pistachio slivers.",
    price: 9.0,
    image: "/images/brand_indian.png",
    categories: ["Desserts"],
  },
  {
    id: "lava-cake",
    name: "Molten Chocolate Lava Cake",
    description: "Decadent dark chocolate cake with a rich liquid warm chocolate center, served with vanilla bean gelato.",
    price: 11.0,
    image: "/images/about_details.png",
    categories: ["Desserts"],
  },
  {
    id: "mango-lassi",
    name: "Alphonso Mango Lassi",
    description: "Traditional thick yoghurt shake blended with sweet Alphonso mango pulp and cardamom.",
    price: 7.0,
    image: "/images/brand_indian.png",
    categories: ["Beverages"],
  },
  {
    id: "classic-mojito",
    name: "Royal Mint & Lime Mojito",
    description: "A refreshing muddled mocktail with fresh spearmint leaves, lime juice, brown sugar, and soda.",
    price: 9.0,
    image: "/images/brand_rosegarden.png",
    categories: ["Beverages"],
  },
];

const categories = [
  "All",
  "Starters",
  "Indian",
  "Chinese",
  "Italian",
  "Continental",
  "Main Course",
  "Desserts",
  "Beverages",
];

export default function FeaturedMenu() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Listen for brand section clicks that trigger category changes
  useEffect(() => {
    const handleSetCategory = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail && categories.includes(customEvent.detail)) {
        setSelectedCategory(customEvent.detail);
      }
    };

    window.addEventListener("setMenuCategory", handleSetCategory);
    return () => window.removeEventListener("setMenuCategory", handleSetCategory);
  }, []);

  const filteredItems = menuItems.filter(
    (item) =>
      selectedCategory === "All" || item.categories.includes(selectedCategory)
  );

  const handlePreOrder = (itemName: string) => {
    const element = document.querySelector("#reservation");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      const event = new CustomEvent("preOrderDish", { detail: itemName });
      window.dispatchEvent(event);
    }
  };

  return (
    <section id="menu" className="py-24 bg-luxury-bg border-b border-luxury-border/30 relative overflow-hidden">
      {/* Lighting overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/3 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] text-gold font-medium block">
            Exquisite Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-white">
            Our Featured <span className="font-semibold gold-text-gradient">Menu</span>
          </h2>
          <div className="w-20 h-[1.5px] bg-gold mx-auto mt-4" />
          <p className="text-sm font-light text-luxury-secondary leading-relaxed">
            Savor signature dishes curated by our executive chefs, representing fine culinary arts across Indian, Asian, and European cuisines.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-4xl mx-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide uppercase transition-all duration-300 border cursor-pointer ${
                selectedCategory === category
                  ? "bg-gold border-gold text-black font-semibold"
                  : "bg-luxury-card border-luxury-border/60 text-luxury-secondary hover:text-gold hover:border-gold"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid with AnimatePresence */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="group glass-card rounded-2xl overflow-hidden flex flex-col h-full bg-luxury-card/25"
              >
                {/* Image & Price */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-luxury-border/30">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Price Tag */}
                  <div className="absolute top-4 right-4 bg-black/75 backdrop-blur-md border border-gold/40 rounded-full px-4 py-1.5 text-xs text-gold font-semibold font-display shadow-lg">
                    ${item.price.toFixed(2)}
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-6 flex flex-col flex-grow space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-lg sm:text-xl font-display font-medium text-white group-hover:text-gold transition-colors duration-300">
                      {item.name}
                    </h3>
                    <p className="text-xs text-luxury-secondary font-light leading-relaxed flex-grow">
                      {item.description}
                    </p>
                  </div>

                  {/* Pre-order Button */}
                  <div className="pt-2 mt-auto">
                    <button
                      onClick={() => handlePreOrder(item.name)}
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl border border-luxury-border/80 group-hover:border-gold/60 group-hover:bg-gold/5 text-luxury-text group-hover:text-gold text-xs tracking-wider uppercase font-semibold transition-all duration-300 cursor-pointer"
                    >
                      <span className="flex items-center space-x-2">
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Order Now / Book</span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
