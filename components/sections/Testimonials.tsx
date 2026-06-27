"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="w-full relative py-32 flex flex-col items-center justify-center z-10 px-4 md:px-16">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-20 text-center"
      >
        Customer Reviews
      </motion.h2>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-5xl rounded-[40px] overflow-hidden relative shadow-2xl glass-card flex flex-col md:flex-row"
      >
        {/* Testimonial Content */}
        <div className="w-full md:w-1/2 p-12 flex flex-col justify-center relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <img 
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80" 
              alt="Gregory" 
              className="w-16 h-16 rounded-full border-2 border-[#26a59c] object-cover"
            />
            <div>
              <h4 className="text-xl font-medium text-white">Gregory</h4>
              <div className="flex gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#26a59c] fill-[#26a59c]" />
                ))}
              </div>
            </div>
          </div>
          
          <p className="text-lg text-white/80 leading-relaxed italic mb-8">
            «This was the most breathtaking journey of my life. 
            The Northern Lights, the incredible landscapes of Iceland, and the superb organization by Skandi Tours.
            Every detail was thought through to the smallest degree. I will definitely come back again!»
          </p>
          
          <span className="text-sm font-semibold tracking-wider text-[#26a59c] uppercase">Tour: Iceland, Snæfellsnes</span>
        </div>

        {/* Destination Image Area */}
        <div className="w-full md:w-1/2 min-h-[400px] relative">
          <img 
            src="https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&q=80" 
            alt="Iceland" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#041214] via-[#041214]/50 to-transparent md:block hidden" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041214] via-[#041214]/50 to-transparent md:hidden block" />
        </div>
      </motion.div>
    </section>
  );
}
