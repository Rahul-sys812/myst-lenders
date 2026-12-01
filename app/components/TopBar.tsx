"use client";

import { useState, useEffect } from "react";
import { Phone, ShieldCheck, Sparkles, Lock, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { FaWhatsapp, FaBolt } from "react-icons/fa6";

interface TopBarProps {
  onOpenModal?: () => void;
}

const TICKER_MESSAGES = [
  {
    tag: "LIVE OFFER",
    tagBg: "bg-emerald-50 text-[#145e2e] border-emerald-300/80",
    Icon: FaBolt,
    iconColor: "text-[#1a7a3c]",
    text: "Flat ₹99 Tech Assessment — Matched with 38+ RBI-registered lenders in 2 mins!",
    highlight: "Zero Brokerage",
    actionText: "Claim ₹99 Match",
  },
  {
    tag: "BUREAU SAFE",
    tagBg: "bg-slate-100 text-slate-800 border-slate-300/80",
    Icon: ShieldCheck,
    iconColor: "text-[#1a7a3c]",
    text: "Soft Bureau Eligibility Diagnostic — 0 hard inquiries & zero impact on CIBIL score.",
    highlight: "100% CIBIL Protected",
    actionText: "Check Free Odds",
  },
  {
    tag: "FAST-TRACK",
    tagBg: "bg-emerald-50 text-[#145e2e] border-emerald-300/80",
    Icon: Sparkles,
    iconColor: "text-[#1a7a3c]",
    text: "Personal & Business loans up to ₹40 Lakhs starting @ 10.49% p.a.",
    highlight: "Direct e-Sanctions",
    actionText: "Apply Online",
  },
  {
    tag: "SPAM-FREE",
    tagBg: "bg-slate-100 text-slate-800 border-slate-300/80",
    Icon: Lock,
    iconColor: "text-slate-700",
    text: "256-Bit TLS Vault — Zero telemarketing spam calls & strict no data-selling guarantee.",
    highlight: "RBI-Regulated Only",
    actionText: "Learn Security",
  },
];

export default function TopBar({ onOpenModal }: TopBarProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isFading, setIsFading] = useState(false);

  // Auto-rotate ticker every 4.5 seconds with smooth fade
  useEffect(() => {
    const timer = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setActiveIdx((prev) => (prev + 1) % TICKER_MESSAGES.length);
        setIsFading(false);
      }, 250);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFading(true);
    setTimeout(() => {
      setActiveIdx((prev) => (prev - 1 + TICKER_MESSAGES.length) % TICKER_MESSAGES.length);
      setIsFading(false);
    }, 200);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFading(true);
    setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) % TICKER_MESSAGES.length);
      setIsFading(false);
    }, 200);
  };

  const current = TICKER_MESSAGES[activeIdx];
  const CurrentIcon = current.Icon;

  const handleActionClick = () => {
    if (onOpenModal) {
      onOpenModal();
    } else {
      const el = document.getElementById("loan-categories") || document.getElementById("home");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.href = "/#loan-categories";
      }
    }
  };

  return (
    <div className="relative z-50 bg-white text-gray-800 text-xs border-b border-gray-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.03)] select-none">
      
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-9 sm:h-10 flex items-center justify-between gap-3">
        
        {/* Left: Minimalist Live Announcement Ticker */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          
          {/* Neutral Live Badge */}
          <div className="flex-shrink-0 flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-slate-800">
            <span className="inline-flex rounded-full h-1.5 w-1.5 bg-[#1a7a3c]" />
            <span className="font-extrabold hidden xs:inline">{current.tag}</span>
            <span className="font-extrabold xs:hidden">LIVE</span>
          </div>

          {/* Ticker Controls (Prev / Next arrows) */}
          <div className="hidden lg:flex items-center gap-0.5 text-gray-400">
            <button
              onClick={handlePrev}
              aria-label="Previous announcement"
              className="p-1 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors cursor-pointer"
            >
              <ChevronLeft size={13} />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next announcement"
              className="p-1 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors cursor-pointer"
            >
              <ChevronRight size={13} />
            </button>
          </div>

          {/* Rotating Message with Fade Transition */}
          <div
            onClick={handleActionClick}
            className={`min-w-0 flex items-center gap-2 cursor-pointer transition-all duration-300 ${
              isFading ? "opacity-0 -translate-y-1" : "opacity-100 translate-y-0"
            }`}
          >
            <div className="hidden sm:flex items-center justify-center w-5 h-5 rounded-full bg-emerald-50/80 border border-emerald-200/75 flex-shrink-0">
              <CurrentIcon className="text-emerald-600" size={11} />
            </div>
            
            <p className="truncate text-[11px] sm:text-xs text-slate-700 font-medium">
              <span className="inline-block px-1.5 py-0.2 rounded bg-slate-100 text-slate-800 font-bold text-[10px] tracking-tight border border-slate-200 hidden md:inline mr-1.5">
                {current.highlight}
              </span>
              <span className="text-slate-800">{current.text}</span>
            </p>

            {/* Clickable inline pill */}
            <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-bold text-slate-900 hover:text-[#1a7a3c] hover:underline underline-offset-2 ml-1 flex-shrink-0">
              {current.actionText} <ArrowRight size={11} />
            </span>
          </div>
        </div>

        {/* Right: Quick Channels & Conversion Actions */}
        <div className="flex-shrink-0 flex items-center gap-2 sm:gap-2.5 text-xs font-semibold">
          
          {/* Toll-Free Help */}
          <a
            href="tel:18004196978"
            className="flex items-center gap-1.5 text-gray-700 hover:text-gray-950 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-full transition-all group"
            title="Toll-Free Helpline: 1800-419-MYST"
          >
            <div className="w-4 h-4 rounded-full bg-slate-200/80 flex items-center justify-center text-slate-800 group-hover:bg-slate-900 group-hover:text-white transition-all">
              <Phone size={9} />
            </div>
            <span className="hidden lg:inline text-gray-500 font-medium text-[11px]">Helpline:</span>
            <span className="font-extrabold text-gray-900 text-[11px] sm:text-xs tracking-tight">1800-419-MYST</span>
          </a>

          {/* WhatsApp Live Support Pill */}
          <a
            href="https://wa.me/919288470344?text=Hi%20MYST,%20I%20want%20to%20check%20my%20loan%20eligibility"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 transition-all group"
            title="Chat with Loan Advisor on WhatsApp"
          >
            <FaWhatsapp size={13} className="text-[#1a7a3c] group-hover:scale-110 transition-transform" />
            <span className="text-[11px] font-bold hidden sm:inline">WhatsApp Help</span>
          </a>

          {/* Quick Match Action Button */}
          <button
            onClick={handleActionClick}
            className="btn-shine hidden sm:inline-flex items-center gap-1 px-3.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider text-white bg-[#1a7a3c] hover:bg-[#145e2e] shadow-xs cursor-pointer transition-all"
          >
            <FaBolt size={10} className="text-white" />
            <span>Check Odds</span>
          </button>
        </div>

      </div>

    </div>
  );
}
