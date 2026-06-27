"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Heart, Star } from "lucide-react";

interface FloatingCardProps {
  image: string;
  country: string;
  rating: number;
  price: string;
  size: "small" | "medium" | "large";
  top: string;
  left: string;
  speed: number;
  index: number;
}

const FloatingCard = ({ image, country, rating, price, size, top, left, speed, index }: FloatingCardProps) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100 * speed, -100 * speed]);

  const sizeClasses = {
    small: "w-[200px] h-[280px]",
    medium: "w-[260px] h-[360px]",
    large: "w-[320px] h-[450px]",
  };

  return (
    <motion.div
      ref={ref}
      style={{ top, left, y }}
      whileHover={{ scale: 1.05, zIndex: 50 }}
      className={`absolute ${sizeClasses[size]} rounded-[30px] overflow-hidden group shadow-2xl glass-card z-20 cursor-pointer`}
    >
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <img 
          src={image} 
          alt={country} 
          style={{ animationDelay: `${index * -3}s` }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 animate-auto-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-[#041214]/90" />
      </div>

      <div className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 hover:bg-white/30 transition-colors">
        <Heart className="w-3 h-3 text-white" />
      </div>

      <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-col gap-1">
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-2.5 h-2.5 ${i < Math.floor(rating) ? "text-[#26a59c] fill-[#26a59c]" : "text-white/30"}`} />
          ))}
        </div>
        <h3 className="text-sm md:text-lg font-medium text-white leading-tight">{country}</h3>
        <p className="text-xs md:text-sm font-semibold text-white/80">{price}</p>
      </div>
    </motion.div>
  );
};

export default function CruiseTours() {
  const cards: Omit<FloatingCardProps, 'index'>[] = [
    {
      image: "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=800&q=80",
      country: "Iceland, Reykjavik",
      rating: 5,
      price: "2 200 $",
      size: "medium",
      top: "10%",
      left: "10%",
      speed: 0.8,
    },
    {
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
      country: "Finland, Helsinki",
      rating: 4,
      price: "1 800 $",
      size: "large",
      top: "20%",
      left: "40%",
      speed: 1.2,
    },
    {
      image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80",
      country: "Norway, Oslo",
      rating: 5,
      price: "2 500 $",
      size: "small",
      top: "5%",
      left: "75%",
      speed: 0.5,
    },
    {
      image: "https://images.unsplash.com/photo-1513553404607-988bf2703777?auto=format&fit=crop&w=800&q=80",
      country: "Sweden, Stockholm",
      rating: 5,
      price: "1 900 $",
      size: "medium",
      top: "50%",
      left: "65%",
      speed: 1.5,
    },
    {
      image: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=800&q=80",
      country: "Denmark, Copenhagen",
      rating: 4.5,
      price: "1 600 $",
      size: "small",
      top: "60%",
      left: "20%",
      speed: 0.9,
    },
  ];

  return (
    <section className="w-full relative py-32 min-h-[120vh] flex flex-col items-center z-10 overflow-hidden">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-24 relative z-30"
      >
        Cruise Tours
      </motion.h2>

      <div className="relative w-full max-w-7xl h-[800px] mx-auto">
        {cards.map((card, index) => (
          <FloatingCard key={index} index={index} {...card} />
        ))}
      </div>
    </section>
  );
}
