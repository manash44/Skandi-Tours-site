"use client";

import { motion } from "framer-motion";
import { Heart, Star } from "lucide-react";

interface TourCardProps {
  image: string;
  country: string;
  rating: number;
  price: string;
  position: "left-far" | "left-mid" | "center" | "right-mid" | "right-far";
  index?: number;
}

const TourCard = ({ image, country, rating, price, position, index = 0 }: TourCardProps) => {
  const positionStyles = {
    "left-far": { x: "-110%", scale: 0.75, zIndex: 10, rotate: -4 },
    "left-mid": { x: "-55%", scale: 0.85, zIndex: 20, rotate: -2 },
    "center": { x: "0%", scale: 1, zIndex: 30, rotate: 0 },
    "right-mid": { x: "55%", scale: 0.85, zIndex: 20, rotate: 2 },
    "right-far": { x: "110%", scale: 0.75, zIndex: 10, rotate: 4 },
  };

  return (
    <motion.div
      initial={positionStyles[position]}
      whileHover={{ 
        scale: positionStyles[position].scale * 1.05, 
        zIndex: 40, 
        y: -20,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 40px rgba(38, 165, 156, 0.2)"
      }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="absolute top-0 left-1/2 -translate-x-1/2 w-[280px] h-[400px] md:w-[320px] md:h-[450px] rounded-[30px] overflow-hidden group cursor-pointer shadow-2xl glass-card"
    >
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <motion.img 
          src={`${image}&w=800`} 
          alt={country} 
          style={{ animationDelay: `${index * -2.5}s` }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 animate-auto-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-[#041214]/90" />
      </div>

      <div className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 hover:bg-white/30 transition-colors">
        <Heart className="w-4 h-4 text-white" />
      </div>

      <div className="absolute bottom-6 left-6 right-6 z-10 flex flex-col gap-2">
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-3 h-3 ${i < Math.floor(rating) ? "text-[#26a59c] fill-[#26a59c]" : "text-white/30"}`} />
          ))}
        </div>
        <h3 className="text-xl font-medium text-white">{country}</h3>
        <p className="text-sm font-semibold text-white/80">{price}</p>
      </div>
    </motion.div>
  );
};

export default function HotTours() {
  const tours: TourCardProps[] = [
    {
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
      country: "Sweden, Kiruna",
      rating: 5,
      price: "1 200 $",
      position: "left-far",
    },
    {
      image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=800&q=80",
      country: "Norway, Bergen",
      rating: 5,
      price: "1 500 $",
      position: "left-mid",
    },
    {
      image: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=800&q=80",
      country: "Iceland, Snæfellsnes",
      rating: 5,
      price: "1 800 $",
      position: "center",
    },
    {
      image: "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&w=800&q=80",
      country: "Norway, Tromsø",
      rating: 4.5,
      price: "1 400 $",
      position: "right-mid",
    },
    {
      image: "https://images.unsplash.com/photo-1469594292607-7bd90f8d3ba4?auto=format&fit=crop&w=800&q=80",
      country: "Greenland",
      rating: 5,
      price: "2 100 $",
      position: "right-far",
    },
  ];

  return (
    <section className="w-full relative py-24 min-h-[80vh] flex flex-col items-center justify-center z-10 overflow-hidden">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-20"
      >
        Hot Tours
      </motion.h2>

      <div className="relative w-full max-w-7xl h-[450px] mx-auto flex items-center justify-center">
        {tours.map((tour, index) => (
          <TourCard key={index} index={index} {...tour} />
        ))}
      </div>
    </section>
  );
}
