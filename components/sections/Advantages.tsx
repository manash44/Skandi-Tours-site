"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface AdvantageItemProps {
  image: string;
  title: string;
  description: string;
  index: number;
}

const AdvantageItem = ({ image, title, description, index }: AdvantageItemProps) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className={`flex items-center w-full mb-24 relative ${isEven ? 'justify-start' : 'justify-end'}`}
    >
      <div className={`flex items-center w-1/2 ${isEven ? 'flex-row' : 'flex-row-reverse'}`}>
        {/* Text Side */}
        <div className={`flex-1 flex flex-col ${isEven ? 'text-right pr-12' : 'text-left pl-12'}`}>
          <h3 className="text-xl font-medium text-white mb-2">{title}</h3>
          <p className="text-sm text-white/60 leading-relaxed">{description}</p>
        </div>

        {/* Image Bubble */}
        <div className="relative z-10 w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-[6px] border-[#041214] shadow-2xl shrink-0 flex items-center justify-center bg-black group cursor-pointer">
          <img 
            src={image} 
            alt={title} 
            style={{ animationDelay: `${index * -3}s` }}
            className="w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-110 animate-auto-zoom" 
          />
        </div>
      </div>
      
      {/* Center Dot */}
      <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#26a59c] z-20 shadow-[0_0_15px_rgba(38,165,156,0.6)]" />
    </motion.div>
  );
};

export default function Advantages() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const items: AdvantageItemProps[] = [
    {
      image: "https://images.unsplash.com/photo-1513553404607-988bf2703777?auto=format&fit=crop&w=800&q=80",
      title: "Exclusive Tours Only",
      description: "We create unique routes that you won't find in regular agencies. Every tour is a story lived by us.",
      index: 0,
    },
    {
      image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80",
      title: "Total Immersion",
      description: "We don't just show beautiful places, we immerse you in the culture, traditions, and life of the northern peoples.",
      index: 1,
    },
    {
      image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=800&q=80",
      title: "Safety and Comfort",
      description: "All our guides have rescue certificates, and the transport is thoroughly checked before every departure.",
      index: 2,
    },
    {
      image: "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&w=800&q=80",
      title: "Eco-friendly Approach",
      description: "We care about the fragile nature of the North and follow strict ecotourism rules in all our travels.",
      index: 3,
    },
  ];

  return (
    <section ref={containerRef} className="w-full relative py-32 min-h-[100vh] flex flex-col items-center z-10">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-24"
      >
        Our Advantages
      </motion.h2>

      <div className="relative w-full max-w-4xl mx-auto">
        {/* SVG Animated Line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/10 z-0">
          <motion.div 
            style={{ scaleY: pathLength, transformOrigin: "top" }}
            className="w-full h-full bg-gradient-to-b from-[#26a59c] to-[#0b2a25]"
          />
        </div>

        <div className="relative w-full pt-12">
          {items.map((item) => (
            <AdvantageItem key={item.index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
