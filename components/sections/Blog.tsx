"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface BlogPostProps {
  image: string;
  title: string;
  description: string;
  delay: number;
}

const BlogPost = ({ image, title, description, delay }: BlogPostProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className="flex flex-col group cursor-pointer"
    >
      <div className="w-full h-[350px] rounded-[30px] overflow-hidden relative mb-6 glass-card shadow-lg group-hover:shadow-[0_0_40px_rgba(38,165,156,0.3)] transition-all duration-500 group-hover:-translate-y-4">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      
      <h3 className="text-2xl font-medium text-white mb-3 group-hover:text-[#26a59c] transition-colors">{title}</h3>
      <p className="text-white/60 mb-4 line-clamp-2">{description}</p>
      
      <div className="flex items-center gap-2 text-sm font-semibold text-white/90 group-hover:text-[#26a59c] transition-colors mt-auto">
        Read Article <ArrowRight className="w-4 h-4" />
      </div>
    </motion.div>
  );
};

export default function Blog() {
  const posts: BlogPostProps[] = [
    {
      image: "https://images.unsplash.com/photo-1498429089284-41f8cf3ffd39?auto=format&fit=crop&w=800&q=80",
      title: "Iceland — A Country of Cosmic Landscapes",
      description: "Learn why Iceland is called another planet, and which places are a must-visit.",
      delay: 0,
    },
    {
      image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=800&q=80",
      title: "Where to Catch the Northern Lights?",
      description: "Top 5 best locations in Scandinavia for observing the most beautiful natural phenomenon.",
      delay: 0.2,
    },
    {
      image: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?auto=format&fit=crop&w=800&q=80",
      title: "20 Interesting Facts About Finland",
      description: "The happiest country in the world holds many amazing secrets.",
      delay: 0.4,
    },
  ];

  return (
    <section className="w-full relative py-32 flex flex-col items-center justify-center z-10 px-4 md:px-16">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-20 text-center"
      >
        Our Blog
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-7xl">
        {posts.map((post, index) => (
          <BlogPost key={index} {...post} />
        ))}
      </div>
    </section>
  );
}
