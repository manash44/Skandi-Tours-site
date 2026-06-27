"use client";

import { motion } from "framer-motion";
import { Camera, MessageCircle, Video, MessageSquare } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full relative bg-[#020b0d] pt-24 pb-12 z-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 md:px-16 flex flex-col">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo & About */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#26a59c] flex items-center justify-center">
                <span className="text-xs font-bold text-[#020b0d]">ST</span>
              </div>
              <span className="font-semibold tracking-wider text-lg text-white">Skandi Tours</span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed">
              Discover the boundless beauty of the Arctic — these are not just routes, but a new perspective on life.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-medium mb-2">Navigation</h4>
            <Link href="#" className="text-sm text-white/50 hover:text-[#26a59c] transition-colors">Home</Link>
            <Link href="#" className="text-sm text-white/50 hover:text-[#26a59c] transition-colors">Tours</Link>
            <Link href="#" className="text-sm text-white/50 hover:text-[#26a59c] transition-colors">About Us</Link>
            <Link href="#" className="text-sm text-white/50 hover:text-[#26a59c] transition-colors">Reviews</Link>
            <Link href="#" className="text-sm text-white/50 hover:text-[#26a59c] transition-colors">Blog</Link>
          </div>

          {/* Contacts */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-medium mb-2">Contact</h4>
            <a href="tel:+79999999999" className="text-sm text-white/50 hover:text-[#26a59c] transition-colors">+1 555 123 4567</a>
            <a href="mailto:info@skanditours.com" className="text-sm text-white/50 hover:text-[#26a59c] transition-colors">info@skanditours.com</a>
            <span className="text-sm text-white/50">123 Example St, London, UK</span>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-medium mb-2">Newsletter</h4>
            <div className="flex bg-white/5 rounded-full overflow-hidden border border-white/10 p-1">
              <input 
                type="email" 
                placeholder="Your e-mail" 
                className="bg-transparent text-sm text-white px-4 focus:outline-none w-full placeholder:text-white/30"
                suppressHydrationWarning
              />
              <button className="bg-[#26a59c] text-[#020b0d] rounded-full px-6 py-2 text-sm font-medium hover:bg-[#208b83] transition-colors">
                OK
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 gap-6">
          <p className="text-xs text-white/40">copyright by MPDwebDEv's</p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#26a59c] hover:border-[#26a59c] hover:text-[#020b0d] text-white/60 transition-all">
              <Camera className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#26a59c] hover:border-[#26a59c] hover:text-[#020b0d] text-white/60 transition-all">
              <MessageCircle className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#26a59c] hover:border-[#26a59c] hover:text-[#020b0d] text-white/60 transition-all">
              <Video className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#26a59c] hover:border-[#26a59c] hover:text-[#020b0d] text-white/60 transition-all">
              <MessageSquare className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
