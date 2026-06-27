"use client";

import { motion } from "framer-motion";
import { Heart, Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

interface TourCardData {
  image: string;
  country: string;
  rating: number;
  price: string;
  badge?: string;
}

interface TourCarouselProps {
  title: string;
  tours: TourCardData[];
}

export default function TourCarousel({ title, tours }: TourCarouselProps) {
  return (
    <section className="w-full relative py-24 flex flex-col items-center justify-center z-10 overflow-hidden">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-16"
      >
        {title}
      </motion.h2>

      <div className="w-full max-w-[100vw] px-4 md:px-0">
        <Swiper
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={"auto"}
          initialSlide={2}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2.5,
            slideShadows: false,
          }}
          modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
          className="w-full max-w-6xl !pb-12"
        >
          {tours.map((tour, index) => (
            <SwiperSlide key={index} className="!w-[280px] md:!w-[320px] !h-[400px] md:!h-[450px]">
              {({ isActive }) => (
                <div className={`relative w-full h-full rounded-[30px] overflow-hidden group shadow-2xl glass-card transition-all duration-500 ${isActive ? 'scale-105 z-40' : 'scale-95 opacity-70 z-10'}`}>
                  <div className="absolute inset-0 w-full h-full overflow-hidden">
                    <img 
                      src={tour.image} 
                      alt={tour.country} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 animate-auto-zoom"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-[#041214]/90" />
                  </div>

                  {tour.badge && (
                    <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-xs font-medium text-white">
                      {tour.badge}
                    </div>
                  )}

                  <div className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 hover:bg-white/30 transition-colors cursor-pointer">
                    <Heart className="w-4 h-4 text-white" />
                  </div>

                  <div className="absolute bottom-6 left-6 right-6 z-10 flex flex-col gap-2">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < Math.floor(tour.rating) ? "text-[#26a59c] fill-[#26a59c]" : "text-white/30"}`} />
                      ))}
                    </div>
                    <h3 className="text-xl font-medium text-white">{tour.country}</h3>
                    <p className="text-sm font-semibold text-white/80">{tour.price}</p>
                  </div>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
