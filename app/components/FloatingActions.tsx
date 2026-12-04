"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowDown } from "lucide-react";
import { FaWhatsapp, FaPhone } from "react-icons/fa6";

export default function FloatingActions() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollDirection, setScrollDirection] = useState<"down" | "up">("down");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      setIsScrolled(scrollPos > 150);

      // If user is near bottom (>70%), button scrolls to top, otherwise scrolls to bottom
      if (scrollPos > docHeight * 0.6) {
        setScrollDirection("up");
      } else {
        setScrollDirection("down");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToggle = () => {
    if (scrollDirection === "up") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-6 right-5 sm:right-6 z-40 flex flex-col items-center gap-3"
    >
      
      {/* Scroll to Top / Bottom Button */}
      <button
        onClick={handleScrollToggle}
        className="w-11 h-11 rounded-full bg-white text-gray-800 shadow-xl border border-gray-200 hover:bg-gray-50 hover:text-green-700 flex items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95 group"
        title={scrollDirection === "up" ? "Scroll to Top" : "Scroll to Bottom"}
        aria-label="Scroll Toggle"
      >
        {scrollDirection === "up" ? (
          <ArrowUp size={19} className="group-hover:-translate-y-0.5 transition-transform" />
        ) : (
          <ArrowDown size={19} className="group-hover:translate-y-0.5 transition-transform" />
        )}
      </button>

      {/* Call Floating Button */}
      <a
        href="tel:+919467101648"
        className="w-12 h-12 rounded-full bg-[#1a7a3c] text-white shadow-xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95 hover:brightness-110"
        title="Call Support Helpline: +91 9467101648"
        aria-label="Call Support"
      >
        <FaPhone size={18} />
      </a>

      {/* WhatsApp Floating Button with Ripple */}
      <div className="relative">
        <span className="absolute -inset-1 rounded-full bg-green-500/40 animate-ping pointer-events-none" />
        <a
          href="https://wa.me/919467101648?text=Hi%20MYST,%20I%20want%20to%20know%20my%20loan%20options"
          target="_blank"
          rel="noreferrer"
          className="relative w-13 h-13 rounded-full bg-[#25D366] text-white shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95 hover:brightness-105"
          title="Chat with Loan Expert on WhatsApp"
          aria-label="WhatsApp Support"
        >
          <FaWhatsapp size={28} />
        </a>
      </div>

    </motion.div>
  );
}
