"use client";

import { useState, useEffect, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Zap,
  ArrowRight,
  TrendingDown,
  Building2,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { FaBuildingColumns, FaArrowRightLong } from "react-icons/fa6";

interface HeroCarouselProps {
  onStart: () => void;
}

export default function HeroCarousel({ onStart }: HeroCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const banners = [
    {
      id: 1,
      tag: "Lowest Interest Rates in India",
      tagColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
      headline: "Personal Loans up to ₹40 Lakhs from Top Banks",
      subheadline:
        "Compare pre-approved offers from HDFC Bank, ICICI Bank, SBI, and Axis Bank starting at just 10.49% p.a. with zero branch visit.",
      primaryCta: "Check Bank Rates Now",
      secondaryCta: "View 38+ Lenders",
      accentBg: "from-[#0f3d20] via-[#165a2f] to-[#0a2c16]",
      highlights: [
        { label: "Interest Rate", value: "10.49% p.a." },
        { label: "Max Loan Amount", value: "₹40 Lakh" },
        { label: "Tenure", value: "Up to 7 Years" },
      ],
      icon: FaBuildingColumns,
    },
    {
      id: 2,
      tag: "Pre-Qualified Assessment",
      tagColor: "bg-amber-100 text-amber-900 border-amber-300",
      headline: "Unlock 38+ RBI Lenders for just ₹99 Assessment Fee",
      subheadline:
        "No middleman commissions. No spam calls. Our algorithmic matching connects your profile with lenders having the highest sanction probability.",
      primaryCta: "Start ₹99 Assessment",
      secondaryCta: "How Assessment Works",
      accentBg: "from-[#112f45] via-[#1a4a6e] to-[#0d2436]",
      highlights: [
        { label: "RBI Lenders", value: "38+ Banks/NBFCs" },
        { label: "Assessment Fee", value: "Flat ₹99 Only" },
        { label: "Match Speed", value: "Under 2 Mins" },
      ],
      icon: Sparkles,
    },
    {
      id: 3,
      tag: "Instant Cash & Gig Economy",
      tagColor: "bg-purple-100 text-purple-900 border-purple-300",
      headline: "Instant Loans for Salaried, Self-Employed & Freelancers",
      subheadline:
        "Get emergency cash from ₹5,000 to ₹5,00,000 disbursed directly into your bank account in 15 minutes with 100% digital KYC.",
      primaryCta: "Get Instant Cash",
      secondaryCta: "Explore Categories",
      accentBg: "from-[#2f1c4a] via-[#4a2e75] to-[#1e1033]",
      highlights: [
        { label: "Disbursal Time", value: "15 Minutes" },
        { label: "Paperwork", value: "100% Digital" },
        { label: "Credit Score", value: "600+ Accepted" },
      ],
      icon: Zap,
    },
  ];

  // Auto-play timer
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused, banners.length]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  return (
    <section
      className="relative overflow-hidden bg-gray-950 text-white select-none border-b border-gray-800"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slides Container */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {banners.map((banner, index) => {
          const Icon = banner.icon;
          return (
            <div
              key={banner.id}
              className={`w-full flex-shrink-0 bg-gradient-to-r ${banner.accentBg} py-10 sm:py-14 px-4 sm:px-6 lg:px-8 relative`}
            >
              {/* Background ambient circular glow */}
              <div className="absolute -top-12 -right-12 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-12 -left-12 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />

              <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                
                {/* Left content */}
                <div className="lg:col-span-8 space-y-4">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider border shadow-sm backdrop-blur-md bg-white/10 text-white border-white/20">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>{banner.tag}</span>
                  </div>

                  {/* Headline */}
                  <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                    {banner.headline}
                  </h2>

                  {/* Subheadline */}
                  <p className="text-sm sm:text-base text-gray-200/90 max-w-2xl font-normal leading-relaxed">
                    {banner.subheadline}
                  </p>

                  {/* CTAs */}
                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <button
                      onClick={onStart}
                      className="btn-shine px-6 py-3.5 rounded-xl bg-white text-gray-950 font-extrabold text-sm shadow-xl hover:bg-gray-100 transition-all flex items-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                      <span>{banner.primaryCta}</span>
                      <FaArrowRightLong size={14} />
                    </button>

                    <a
                      href="#loan-categories"
                      className="px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white font-semibold text-sm hover:bg-white/20 transition-all backdrop-blur-sm"
                    >
                      {banner.secondaryCta}
                    </a>
                  </div>
                </div>

                {/* Right Highlights Cards */}
                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                  {banner.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md flex items-center justify-between gap-4 shadow-sm"
                    >
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-white/70 font-semibold block">
                          {h.label}
                        </span>
                        <span className="text-lg sm:text-xl font-black text-white">
                          {h.value}
                        </span>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-emerald-300 flex-shrink-0">
                        <CheckCircle2 size={20} />
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Prev / Next Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 border border-white/20 text-white flex items-center justify-center transition-all z-20 backdrop-blur-sm"
        aria-label="Previous Slide"
      >
        <ChevronLeft size={20} />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 border border-white/20 text-white flex items-center justify-center transition-all z-20 backdrop-blur-sm"
        aria-label="Next Slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Indicator Dots */}
      <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`transition-all rounded-full ${
              currentSlide === i
                ? "w-7 h-2.5 bg-emerald-400"
                : "w-2.5 h-2.5 bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
