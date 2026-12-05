"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck, Wallet, Landmark, Sparkles } from "lucide-react";
import { SectionHeading, ScrollReveal } from "./MotionPrimitives";

export default function TestimonialsCarousel() {
  const testimonials = [
    {
      name: "Aditya S. Kulkarni",
      role: "Lead Software Architect",
      city: "Bengaluru, Karnataka",
      avatarBg: "bg-[#145e2e]",
      initials: "AK",
      categoryTag: "SALARIED PERSONAL LOAN",
      amountDisbursed: "₹8,50,000",
      lender: "HDFC Bank",
      rate: "10.49% p.a.",
      savings: "₹25,500 Brokerage Saved",
      rating: "5.0",
      quote:
        "I was tired of getting 15 spam calls a day from random agents. MYST was a breath of fresh air. Paid ₹99, filled my salary details, and got 4 pre-approved bank matches immediately. Applied directly through the HDFC official link, and funds were in my account by evening!",
    },
    {
      name: "Pooja V. Singhal",
      role: "Director, Singhal Textiles MSME",
      city: "Surat, Gujarat",
      avatarBg: "bg-slate-800",
      initials: "PS",
      categoryTag: "UNSECURED MSME EXPANSION",
      amountDisbursed: "₹24,00,000",
      lender: "Bajaj Finserv",
      rate: "13.50% p.a.",
      savings: "Zero Collateral Required",
      rating: "5.0",
      quote:
        "Our textile unit urgently needed working capital before Diwali. Traditional bank managers kept asking for commercial property mortgage. MYST's algorithm identified 3 NBFCs that lend on GST turnover. We closed the entire sanction in 48 hours without pledging property.",
    },
    {
      name: "Karanjit Singh",
      role: "Independent UI/UX Consultant",
      city: "Gurugram, Haryana",
      avatarBg: "bg-[#0f6b4b]",
      initials: "KS",
      categoryTag: "FREELANCER PROFESSIONAL CREDIT",
      amountDisbursed: "₹4,20,000",
      lender: "Kotak Mahindra Bank",
      rate: "11.25% p.a.",
      savings: "0 CIBIL Bureau Drops",
      rating: "5.0",
      quote:
        "As a freelancer with variable monthly billing, most banks reject my personal loan outright. MYST understood how to evaluate my 1-year bank cashflow and matched me with Kotak. Best part: zero negative CIBIL hard inquiries during the discovery phase.",
    },
    {
      name: "Dr. Ananya Mukherjee",
      role: "Consultant Dental Surgeon",
      city: "Kolkata, West Bengal",
      avatarBg: "bg-slate-900",
      initials: "AM",
      categoryTag: "CLINIC HEALTHCARE EQUIPMENT",
      amountDisbursed: "₹12,00,000",
      lender: "Axis Bank",
      rate: "10.75% p.a.",
      savings: "₹36,000 Saved vs Local DSA",
      rating: "5.0",
      quote:
        "Local loan DSA brokers asked for a 3% cut (₹36,000!) just to submit my clinic papers. On MYST, I paid just ₹99, got direct bank branch nodal officers, and saved thousands. Transparent, dignified, and 100% compliant with RBI guidelines.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-20 lg:py-28 bg-[#f8fafc] relative overflow-hidden text-slate-900 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Upgraded Animated Section Header */}
        <SectionHeading
          eyebrow="Client Proof & Sanctions"
          eyebrowIcon={<Star size={14} />}
          accent="emerald"
          titlePrefix="Real Borrowers, Real Contacts, "
          titleHighlight="Real Trust"
          subtitle="A transparent proof wall of genuine Indian borrowers who bypassed greedy loan brokers and secured institutional funding."
        />

        {/* Featured Proof Card with Framer Motion Slide Transitions */}
        <ScrollReveal
          className="max-w-4xl mx-auto"
        >
          <div
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
            className="rounded-3xl bg-white border border-slate-200/90 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.12)] overflow-hidden transition-all duration-500 relative hover:border-slate-300 hover:shadow-2xl"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Top Bar */}
                <div className="p-6 sm:p-7 border-b border-slate-100 bg-slate-50/80 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-emerald-50/85 border border-emerald-200/80 text-emerald-700 font-black text-sm flex items-center justify-center shadow-2xs">
                      {current.initials}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-emerald-700 font-bold uppercase tracking-wider block">
                        {current.categoryTag}
                      </span>
                      <h3 className="text-base sm:text-lg font-extrabold text-slate-950 flex items-center gap-2">
                        {current.name}
                        <ShieldCheck size={16} className="text-emerald-600" />
                      </h3>
                      <span className="text-xs text-slate-600 font-semibold">{current.role} • {current.city}</span>
                    </div>
                  </div>

                  {/* Score & Status */}
                  <div className="text-right font-mono">
                    <span className="text-[10px] text-slate-600 font-semibold uppercase tracking-wider block">
                      SATISFACTION SCORE
                    </span>
                    <div className="flex items-center gap-1.5 text-slate-900 font-bold text-sm justify-end">
                      <span>5.0</span>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={13} className="text-amber-400 fill-amber-400" />
                        ))}
                      </div>
                    </div>
                    <span className="text-[10px] text-emerald-700 font-bold tracking-wider uppercase block mt-0.5">
                      ● SANCTIONED &amp; VERIFIED
                    </span>
                  </div>
                </div>

                {/* Testimonial Quote Body */}
                <div className="p-6 sm:p-10 space-y-6">
                  <div className="relative">
                    <Quote size={40} className="text-emerald-200/80 absolute -top-4 -left-4 pointer-events-none" />
                    <p className="text-base sm:text-xl font-medium text-slate-950 leading-relaxed italic pl-6">
                      &ldquo;{current.quote}&rdquo;
                    </p>
                  </div>

                  {/* Bottom 3-Column Info Strip with Whisper-Soft Icon Tints */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-100 font-mono text-xs">
                    
                    <div className="p-4 rounded-xl bg-slate-50/75 border border-slate-200/85 flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-sky-50/80 border border-sky-200/75 text-sky-600 flex items-center justify-center flex-shrink-0">
                        <Wallet size={15} />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase text-slate-600 tracking-wider block font-bold">
                          DISBURSED AMOUNT
                        </span>
                        <span className="text-sm sm:text-base font-black text-slate-950 mt-0.5 block">
                          {current.amountDisbursed}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50/75 border border-slate-200/85 flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50/80 border border-emerald-200/75 text-emerald-600 flex items-center justify-center flex-shrink-0">
                        <Landmark size={15} />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase text-slate-600 tracking-wider block font-bold">
                          MATCHED LENDER
                        </span>
                        <span className="text-sm sm:text-base font-extrabold text-slate-950 mt-0.5 block">
                          {current.lender} ({current.rate})
                        </span>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-50/75 border border-slate-200/85 flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-teal-50/80 border border-teal-200/75 text-teal-600 flex items-center justify-center flex-shrink-0">
                        <Sparkles size={15} />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase text-slate-600 tracking-wider block font-bold">
                          KEY OUTCOME
                        </span>
                        <span className="text-sm sm:text-base font-extrabold text-slate-950 mt-0.5 block">
                          {current.savings}
                        </span>
                      </div>
                    </div>

                  </div>

                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows & Indicator Pills */}
          <div className="flex items-center justify-between mt-8 px-2">
            <div className="flex items-center gap-2 font-mono text-xs text-gray-600">
              <span className="font-semibold text-emerald-700">0{currentIndex + 1}</span>
              <span>/</span>
              <span>0{testimonials.length}</span>
              <div className="flex items-center gap-1.5 ml-3">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setIsAutoPlaying(false);
                      setCurrentIndex(i);
                    }}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === currentIndex ? "w-7 bg-emerald-600" : "w-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Go to slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={prevSlide}
                className="w-11 h-11 rounded-xl bg-white border border-gray-200 text-gray-700 hover:text-emerald-700 hover:border-emerald-500 hover:shadow-md flex items-center justify-center transition-all active:scale-95 shadow-sm"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextSlide}
                className="w-11 h-11 rounded-xl bg-white border border-gray-200 text-gray-700 hover:text-emerald-700 hover:border-emerald-500 hover:shadow-md flex items-center justify-center transition-all active:scale-95 shadow-sm"
                aria-label="Next testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

        </ScrollReveal>

      </div>

    </section>
  );
}
