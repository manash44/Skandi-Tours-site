"use client";

import { motion } from "framer-motion";
import { User, Phone, Menu } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { name: "Tours", href: "#" },
  { name: "Destinations", href: "#" },
  { name: "Booking", href: "#" },
  { name: "About Us", href: "#" },
  { name: "Contact", href: "#" },
];

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="absolute top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 text-white"
    >
      <div className="flex items-center gap-2">
        {/* Logo placeholder */}
        <div className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
          <span className="text-xs font-bold tracking-tighter">ST</span>
        </div>
        <span className="font-semibold tracking-wider text-sm">Skandi tours</span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80">
        {navLinks.map((link) => (
          <Link key={link.name} href={link.href} className="hover:text-white transition-colors relative group">
            {link.name}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all group-hover:w-full"></span>
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-6">
        <a href="tel:+79999999999" className="hidden lg:flex items-center gap-2 text-sm font-medium hover:text-white/80 transition-colors">
          <Phone className="w-4 h-4" />
          <span>+7 999 999 99 99</span>
        </a>
        <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10 hover:bg-white/20 transition-colors">
          <User className="w-4 h-4" />
        </button>
        <button className="md:hidden w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/10 hover:bg-white/20 transition-colors">
          <Menu className="w-4 h-4" />
        </button>
      </div>
    </motion.nav>
  );
}
