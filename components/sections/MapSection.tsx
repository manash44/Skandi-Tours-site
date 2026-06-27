"use client";

import { useRef, useEffect } from "react";
import { motion, useInView, animate } from "framer-motion";

const Counter = ({ value, suffix = "" }: { value: number, suffix?: string }) => {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-100px" });
  
  useEffect(() => {
    if (isInView && nodeRef.current) {
      const controls = animate(0, value, {
        duration: 2.5,
        ease: "easeOut",
        onUpdate(v) {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(v).toString() + suffix;
          }
        }
      });
      return () => controls.stop();
    }
  }, [isInView, value, suffix]);

  return <span ref={nodeRef}>0{suffix}</span>;
};

const MapMarker = ({ top, left, delay = 0, label, image }: { top: string, left: string, delay?: number, label: string, image: string }) => {
  return (
    <motion.div 
      className="absolute flex items-center justify-center cursor-pointer group z-30"
      style={{ top, left }}
      initial={{ scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, type: "spring" }}
    >
      <div className="w-3 h-3 bg-[#26a59c] rounded-full shadow-[0_0_15px_rgba(38,165,156,0.8)] relative z-10 group-hover:scale-150 transition-transform duration-300" />
      <div className="absolute w-10 h-10 bg-[#26a59c]/20 rounded-full animate-ping opacity-75" />
      
      {/* Interactive Tooltip Card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-2 opacity-0 scale-90 group-hover:opacity-100 group-hover:translate-y-4 group-hover:scale-100 transition-all duration-300 pointer-events-none z-50">
        <div className="w-48 p-2 glass-card rounded-xl flex flex-col items-center gap-2 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] border border-white/10 bg-black/60 backdrop-blur-xl">
           <img src={`${image}&w=400`} className="w-full h-24 object-cover rounded-lg" alt={label} />
           <span className="text-white text-sm font-medium tracking-wide pb-1">{label}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default function MapSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { value: 20, suffix: "K+", label: "Happy Clients", desc: "Trust us with their dreams" },
    { value: 150, suffix: "+", label: "Unique Tours", desc: "Handcrafted itineraries" },
    { value: 40, suffix: "", label: "Countries to Visit", desc: "Across the global North" },
  ];

  return (
    <section className="w-full relative py-32 min-h-[90vh] flex items-center justify-center z-10 overflow-hidden">
      <div className="max-w-7xl w-full mx-auto px-4 md:px-16 flex flex-col lg:flex-row items-center justify-between relative gap-16">
        
        {/* Interactive Map Area */}
        <div ref={ref} className="w-full lg:w-3/5 h-[500px] relative flex items-center justify-center mt-10 lg:mt-0">
          
          {/* Radar Graphics */}
          <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
             <div className="w-[200px] h-[200px] rounded-full border border-[#26a59c]/30 absolute animate-[ping_3s_linear_infinite]" />
             <div className="w-[300px] h-[300px] rounded-full border border-[#26a59c]/20 absolute" />
             <div className="w-[450px] h-[450px] rounded-full border border-white/10 absolute border-dashed animate-[spin_40s_linear_infinite]" />
             <div className="w-[600px] h-[600px] rounded-full border border-white/5 absolute" />
          </div>

          <svg viewBox="0 0 800 600" className="w-full h-full drop-shadow-2xl opacity-40">
            <path d="M 300 100 Q 400 50 450 150 T 350 400 Q 300 450 250 350 T 300 100" fill="none" stroke="rgba(38,165,156,0.3)" strokeWidth="2" strokeDasharray="5,5" className="animate-[spin_60s_linear_infinite] origin-center" />
            <path d="M 450 150 Q 550 100 600 200 T 500 450 Q 400 450 350 400 T 450 150" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          </svg>

          {/* Interactive Markers */}
          <MapMarker top="25%" left="35%" delay={0.1} label="Iceland" image="https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&q=80" />
          <MapMarker top="45%" left="50%" delay={0.3} label="Norway" image="https://images.unsplash.com/photo-1520681329215-6205edfc4b60?auto=format&fit=crop&q=80" />
          <MapMarker top="60%" left="65%" delay={0.5} label="Sweden" image="https://images.unsplash.com/photo-1516466723877-e4ec1d736c8a?auto=format&fit=crop&q=80" />
          <MapMarker top="35%" left="70%" delay={0.7} label="Finland" image="https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&q=80" />
        </div>

        {/* Floating Stats Area */}
        <div className="w-full lg:w-2/5 flex flex-col gap-10 relative z-20">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl font-medium tracking-tight text-white mb-4"
            >
              We don't just organize trips, we craft <span className="text-[#26a59c]">unforgettable experiences</span>.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/60 leading-relaxed"
            >
              Explore the untouched beauty of the global North. Our curated journeys take you beyond the ordinary. Hover over the map to preview our premium destinations.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8 mt-6">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                transition={{ duration: 0.8, delay: 0.4 + (i * 0.2), ease: "easeOut" }}
                className="flex flex-col group p-6 rounded-2xl glass-card border border-white/5 hover:border-[#26a59c]/50 transition-colors duration-500 bg-white/[0.02]"
              >
                <span className="text-4xl md:text-5xl font-medium tracking-tighter text-white mb-1 group-hover:text-[#26a59c] transition-colors duration-500">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </span>
                <span className="text-sm text-white/80 tracking-wider uppercase font-semibold">{stat.label}</span>
                <span className="text-xs text-white/40 mt-1">{stat.desc}</span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
