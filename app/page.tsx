import Hero from "@/components/sections/Hero";
import MapSection from "@/components/sections/MapSection";
import HotTours from "@/components/sections/HotTours";
import TourCarousel from "@/components/sections/TourCarousel";
import CruiseTours from "@/components/sections/CruiseTours";
import Advantages from "@/components/sections/Advantages";
import Testimonials from "@/components/sections/Testimonials";
import Blog from "@/components/sections/Blog";
import About from "@/components/sections/About";

const airTours = [
  { image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80", country: "Norway, Svolvær", rating: 5, price: "1 600 $", badge: "7 spots left" },
  { image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=800&q=80", country: "Finland, Jämsä", rating: 5, price: "1 500 $" },
  { image: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=800&q=80", country: "Iceland, Reykjavik", rating: 4, price: "2 100 $" },
  { image: "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&w=800&q=80", country: "Norway, Tromsø", rating: 4.5, price: "1 400 $" },
  { image: "https://images.unsplash.com/photo-1469594292607-7bd90f8d3ba4?auto=format&fit=crop&w=800&q=80", country: "Greenland", rating: 5, price: "2 100 $" },
];

const busTours = [
  { image: "https://images.unsplash.com/photo-1516466723877-e4ec1d736c8a?auto=format&fit=crop&w=800&q=80", country: "Sweden, Stockholm", rating: 5, price: "1 250 $" },
  { image: "https://images.unsplash.com/photo-1513553404607-988bf2703777?auto=format&fit=crop&w=800&q=80", country: "Norway, Bryggen", rating: 4.5, price: "1 350 $" },
  { image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80", country: "Norway, Åndalsnes", rating: 5, price: "1 550 $" },
  { image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80", country: "Denmark, Copenhagen", rating: 4.5, price: "1 600 $" },
];

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      <Hero />
      <MapSection />
      <HotTours />
      <TourCarousel title="Air Tours" tours={airTours} />
      <TourCarousel title="Bus Tours" tours={busTours} />
      <CruiseTours />
      <Advantages />
      <Testimonials />
      <Blog />
      <About />
    </main>
  );
}
