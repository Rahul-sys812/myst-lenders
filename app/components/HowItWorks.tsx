"use client";

import { motion } from "framer-motion";
import { Smartphone, UserCheck, CreditCard, Sparkles, ArrowRight, Layers } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
  ACCENT_THEMES,
  AccentColor,
  SectionHeading,
  StaggerGrid,
  StaggerItem,
  ScrollReveal,
} from "./MotionPrimitives";

interface HowItWorksProps {
  onStartAuth?: () => void;
}

export default function HowItWorks({ onStartAuth }: HowItWorksProps) {
  const { isLoggedIn, goToDashboard } = useAuth();

  const handleAuth = () => {
    if (isLoggedIn) {
      goToDashboard();
      return;
    }
    if (onStartAuth) {
      onStartAuth();
    } else {
      window.location.href = "/";
    }
  };

  const steps: {
    step: string;
    accent: AccentColor;
    icon: typeof Smartphone;
    title: string;
    description: string;
    hoverBoxClass: string;
  }[] = [
    {
      step: "01",
      accent: "emerald",
      icon: Smartphone,
      title: "Mobile Verification",
      description: "Enter your phone number and verify with a secure 6-digit OTP in seconds.",
      hoverBoxClass: "group-hover:bg-emerald-100/80 group-hover:border-emerald-300",
    },
    {
      step: "02",
      accent: "blue",
      icon: UserCheck,
      title: "Share Your Profile",
      description: "Quickly enter basic KYC details, income range, and employment type.",
      hoverBoxClass: "group-hover:bg-sky-100/80 group-hover:border-sky-300",
    },
    {
      step: "03",
      accent: "teal",
      icon: CreditCard,
      title: "Pay ₹99 Assessment Fee",
      description: "A nominal one-time assessment fee unlocks your bespoke lender eligibility matrix.",
      hoverBoxClass: "group-hover:bg-teal-100/80 group-hover:border-teal-300",
    },
    {
      step: "04",
      accent: "purple",
      icon: Sparkles,
      title: "Instant Lender Matches",
      description: "Discover 38+ RBI-registered banks & NBFCs tailored to your exact credit requirements.",
      hoverBoxClass: "group-hover:bg-indigo-100/75 group-hover:border-indigo-300",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 lg:py-24 bg-white relative overflow-hidden border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upgraded Animated Dual-Tone Section Header */}
        <SectionHeading
          eyebrow="Simple 4-Step Process"
          eyebrowIcon={<Layers size={14} />}
          accent="blue"
          titlePrefix="How "
          titleHighlight="MYST Works"
          subtitle="No endless paperwork. No unwanted telecalling. Just transparent, pre-qualified matches from India's top lenders."
        />

        {/* Steps Grid with Light Pastel Icons & Clean Typography */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            const theme = ACCENT_THEMES[item.accent];
            return (
              <StaggerItem key={idx}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className={`relative h-full bg-white p-7 rounded-3xl border border-slate-200/90 ${theme.cardHoverBorder} shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] hover:shadow-xl transition-shadow duration-300 group overflow-hidden`}
                >
                  {/* Step Icon Container & Soft Step Numeral */}
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className={`w-13 h-13 rounded-2xl border ${theme.iconBg} ${theme.iconBorder} ${theme.iconText} ${item.hoverBoxClass} flex items-center justify-center shadow-2xs group-hover:scale-105 transition-all duration-300`}
                    >
                      <Icon size={24} strokeWidth={2} />
                    </div>

                    <div className="flex flex-col items-end">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-mono font-bold uppercase tracking-wider mb-1 ${theme.numberBadge}`}
                      >
                        STEP
                      </span>
                      <span
                        className={`text-3xl sm:text-4xl font-black font-mono tracking-tight bg-gradient-to-br ${theme.numberText} bg-clip-text text-transparent opacity-45 group-hover:opacity-90 transition-opacity duration-300`}
                      >
                        {item.step}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-extrabold text-slate-950 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed font-medium">
                    {item.description}
                  </p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* Animated Section CTA Button */}
        <ScrollReveal delay={0.15} className="mt-14 text-center">
          <motion.button
            type="button"
            onClick={handleAuth}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="btn-shine group relative inline-flex items-center gap-2.5 px-8 py-4 rounded-xl text-white font-bold text-base bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_6px_22px_rgba(26,122,60,0.45)] hover:shadow-[0_10px_28px_rgba(26,122,60,0.6)] ring-1 ring-white/25 transition-all cursor-pointer overflow-hidden"
          >
            <span className="relative z-10">Start Your Match Now</span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              className="relative z-10 inline-flex items-center"
            >
              <ArrowRight size={18} />
            </motion.span>
          </motion.button>
        </ScrollReveal>

      </div>
    </section>
  );
}
