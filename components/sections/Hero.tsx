"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import { Search } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-[100vh] px-4 pt-4 pb-12 flex flex-col"
    >
      {/* Large rounded container for the Hero image */}
      <div className="relative w-full h-full rounded-[40px] overflow-hidden bg-black/20 shadow-2xl">
        
        {/* Background Image/Video with Parallax */}
        <motion.div 
          style={{ y, opacity }}
          className="absolute inset-0 w-full h-[120%] -top-[10%] origin-bottom"
        >
          <img 
            src="https://images.unsplash.com/photo-1579033461387-adb4782b1cde?auto=format&fit=crop&q=80" 
            alt="Northern Lights over Iceland landscape"
            className="w-full h-full object-cover"
          />
          {/* Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#041214]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041214] via-transparent to-transparent" />
        </motion.div>

        <Navbar />

        {/* Content Container */}
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-4 md:px-16 pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="text-center max-w-4xl"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight text-white mb-6 leading-[1.1]">
              Discover the world <br/>
              <span className="italic font-light opacity-90">with Skandi Tours</span>
            </h1>
            <p className="text-sm md:text-base text-white/70 max-w-lg mx-auto mb-12">
              Discover the boundless beauty of the Arctic —<br/>
              these are not just routes, but a new perspective on life
            </p>
          </motion.div>

          {/* Search Panel (Glassmorphism) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="glass-card rounded-[2rem] p-2 flex flex-col md:flex-row items-center gap-4 max-w-5xl w-full mx-auto"
          >
            <div className="flex-1 flex flex-col px-6 py-2 border-r border-white/10 w-full">
              <span className="text-xs text-white/50 mb-1 uppercase tracking-wider">Where</span>
              <input 
                type="text" 
                placeholder="Select destination" 
                className="bg-transparent text-sm text-white focus:outline-none placeholder:text-white/80"
              />
            </div>
            
            <div className="flex-1 flex flex-col px-6 py-2 border-r border-white/10 w-full">
              <span className="text-xs text-white/50 mb-1 uppercase tracking-wider">Date</span>
              <input 
                type="text" 
                placeholder="When" 
                className="bg-transparent text-sm text-white focus:outline-none placeholder:text-white/80"
              />
            </div>

            <div className="flex-1 flex flex-col px-6 py-2 border-r border-white/10 w-full">
              <span className="text-xs text-white/50 mb-1 uppercase tracking-wider">Guests</span>
              <input 
                type="text" 
                placeholder="How many people" 
                className="bg-transparent text-sm text-white focus:outline-none placeholder:text-white/80"
              />
            </div>

            <div className="px-2 w-full md:w-auto mt-2 md:mt-0">
              <button className="w-full md:w-16 h-16 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center transition-all group">
                <Search className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
