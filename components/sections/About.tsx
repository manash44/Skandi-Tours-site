"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const points = [
    {
      title: "Best Price Guarantee",
      desc: "We work directly with hotels and guides, bypassing intermediaries."
    },
    {
      title: "Personalized Approach",
      desc: "We will select a tour that is perfectly suited just for you."
    },
    {
      title: "Large Selection",
      desc: "From budget trips to exclusive VIP tours."
    },
    {
      title: "Safety and Quality",
      desc: "We cooperate only with trusted partners."
    },
    {
      title: "24/7 Support",
      desc: "Our managers are always in touch and ready to help in any situation."
    },
    {
      title: "Exclusive Routes",
      desc: "Visit places hidden from the eyes of regular tourists."
    }
  ];

  return (
    <section className="w-full relative py-32 flex flex-col items-center justify-center z-10 px-4 md:px-16">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-20 text-center"
      >
        About Us
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 w-full max-w-6xl mx-auto">
        {points.map((point, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex items-start gap-4 group"
          >
            <CheckCircle2 className="w-6 h-6 text-[#26a59c] mt-1 shrink-0 group-hover:scale-110 transition-transform" />
            <div>
              <h3 className="text-lg font-medium text-white mb-2">{point.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{point.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
