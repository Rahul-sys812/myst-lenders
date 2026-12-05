"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface HeroProps {
  onStartAuth: (initialEmail?: string) => void;
}

const slides = [
  {
    title: "Personal & Business Loans",
    alt: "MYST Money personal and business loan matching across RBI-registered Indian banks",
    subtitle: "Starting @ 10.49% p.a. • Soft Bureau Check",
    image: "/images/banner-1.jpg",
    cta1: "Apply Now",
    cta2: "Learn More",
    cta2Href: "#how-it-works",
  },
  {
    title: "38+ RBI Lenders",
    alt: "Compare 38+ RBI-registered Scheduled Commercial Banks and NBFCs on MYST Money",
    subtitle: "Direct Bank Sanctions • Zero Agent Spam",
    image: "/images/banner-2.jpg",
    cta1: "Check Eligibility",
    cta2: "Explore Lenders",
    cta2Href: "/lenders",
  },
  {
    title: "Instant ₹99 Assessment",
    alt: "Instant ₹99 digital loan assessment and bank eligibility check on MYST Money",
    subtitle: "Automated Bank Matching in 2 Minutes",
    image: "/images/banner-3.jpg",
    cta1: "Start Assessment",
    cta2: "How It Works",
    cta2Href: "/how-it-works",
  },
];

export default function Hero({ onStartAuth }: HeroProps) {
  const { isLoggedIn, goToDashboard } = useAuth();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const handleAction = () => {
    if (isLoggedIn) {
      goToDashboard();
      return;
    }
    onStartAuth();
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goToSlide = (idx: number) => {
    setActiveSlide(idx);
  };

  const slide = slides[activeSlide];

  return (
    <div className="w-full bg-white py-2 sm:py-3 px-0 sm:px-4 lg:px-8 flex justify-center">
      {/* =========================================================================
          TESLA-STYLE HERO BANNER CONTAINER
          (Exact match to User Reference media_1795503790023_62df8682.jpg)
          ========================================================================= */}
      <section
        id="home"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative w-full max-w-[1600px] h-[480px] sm:h-[540px] lg:h-[580px] overflow-hidden sm:rounded-2xl shadow-xl border border-gray-200/90 bg-gray-950 flex flex-col justify-between"
      >
        {/* Full-bleed background banners with smooth crossfade */}
        <div className="absolute inset-0 z-0">
          {slides.map((s, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === activeSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <img
                src={s.image}
                alt={s.alt}
                width={1376}
                height={768}
                loading="eager"
                decoding="sync"
                className="w-full h-full object-cover object-[50%_20%] sm:object-[50%_25%] absolute inset-0 select-none"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  if (target.src.includes("banner-3.jpg")) {
                    target.src = "/images/banner3.jpg";
                  } else if (!target.src.includes("/banner-3.jpg")) {
                    target.src = "/banner-3.jpg";
                  }
                }}
              />
              {/* Crisp studio gradient overlay preserving model lighting & text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-slate-950/20" />
            </div>
          ))}
        </div>

        {/* Content — Tesla Minimalist Centered Layout with Framer Motion Choreography */}
        <div className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-4 sm:px-8">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              {/* Main Title (Tesla Model 3 typography style) */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-bold text-white tracking-tight leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                {slide.title}
              </h1>

              {/* Subtitle (Tesla simple rate/feature line) */}
              <p className="text-sm sm:text-base md:text-lg text-white/90 font-normal mt-1.5 max-w-xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]">
                {slide.subtitle}
              </p>

              {/* Dual Action Buttons (Tesla Dual Action Button Shape & Sleek Compact Styling) */}
              <div className="flex flex-row items-center justify-center gap-2 sm:gap-3 mt-4 sm:mt-5">
                {/* Primary Button: Solid color, sleek compact rounded-[4px] */}
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleAction}
                  className="btn-shine h-8 sm:h-9 px-3.5 sm:px-5 rounded-[4px] font-semibold text-[11px] sm:text-xs text-white bg-[#1a7a3c] hover:bg-[#156330] shadow-sm transition-colors cursor-pointer inline-flex items-center justify-center min-w-[96px] sm:min-w-[124px]"
                >
                  <span>{slide.cta1}</span>
                </motion.button>

                {/* Secondary Button: Frosted translucent white, sleek compact rounded-[4px] */}
                <motion.a
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  href={slide.cta2Href}
                  className="h-8 sm:h-9 px-3.5 sm:px-5 rounded-[4px] font-semibold text-[11px] sm:text-xs text-gray-900 bg-white/90 hover:bg-white backdrop-blur-md shadow-sm transition-colors cursor-pointer inline-flex items-center justify-center min-w-[96px] sm:min-w-[124px]"
                >
                  <span>{slide.cta2}</span>
                </motion.a>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Tesla-style subtle round dots at bottom center */}
          <div className="flex items-center gap-2 mt-8">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeSlide
                    ? "w-2.5 h-2.5 bg-white shadow-xs"
                    : "w-2 h-2 bg-white/45 hover:bg-white/70"
                }`}
              />
            ))}
          </div>

        </div>

        {/* Tesla-style Left & Right Navigation Buttons (rounded square box with < and >) */}
        <button
          onClick={() => goToSlide((activeSlide - 1 + slides.length) % slides.length)}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-[4px] bg-white/75 hover:bg-white text-gray-900 shadow-md flex items-center justify-center transition-all backdrop-blur-xs cursor-pointer active:scale-95"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => goToSlide((activeSlide + 1) % slides.length)}
          aria-label="Next slide"
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-[4px] bg-white/75 hover:bg-white text-gray-900 shadow-md flex items-center justify-center transition-all backdrop-blur-xs cursor-pointer active:scale-95"
        >
          <ChevronRight size={18} />
        </button>
      </section>
    </div>
  );
}
