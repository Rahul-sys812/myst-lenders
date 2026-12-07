"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap, Cpu, BarChart3, FileCheck, Layers } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
  ACCENT_THEMES,
  AccentColor,
  SectionHeading,
  StaggerGrid,
  StaggerItem,
} from "./MotionPrimitives";

interface ServicesSectionProps {
  onStartAuth: () => void;
}

export default function ServicesSection({ onStartAuth }: ServicesSectionProps) {
  const { isLoggedIn, goToDashboard } = useAuth();

  const handleAction = () => {
    if (isLoggedIn) {
      goToDashboard();
      return;
    }
    onStartAuth();
  };

  const services: {
    title: string;
    badge: string;
    image: string;
    description: string;
    benefits: string[];
    icon: typeof Cpu;
    accent: AccentColor;
  }[] = [
    {
      title: "AI-Powered Lender Discovery",
      badge: "Flagship Engine",
      image: "/images/service-ai.jpg",
      description:
        "Our neural matching algorithm scans 38+ RBI-registered banks and NBFCs to match your specific profile with the highest approval probability.",
      benefits: [
        "Instant lender shortlist in 60 seconds",
        "Matches based on CIBIL, city & salary",
        "Filters out high-rejection lenders",
      ],
      icon: Cpu,
      accent: "emerald",
    },
    {
      title: "Credit Score & Eligibility Diagnostic",
      badge: "Zero CIBIL Drop",
      image: "/images/service-credit.jpg",
      description:
        "Conduct a soft eligibility check that reveals your exact loan sanction limit without triggering a hard pull on your credit report.",
      benefits: [
        "100% safe soft score inquiry",
        "Actionable advice to reach 750+ score",
        "Pre-approved limits across top banks",
      ],
      icon: BarChart3,
      accent: "blue",
    },
    {
      title: "RBI Compliance & Anti-Fraud Shield",
      badge: "Bank-Grade Trust",
      image: "/images/service-shield.jpg",
      description:
        "Protect yourself from unauthorized loan apps and extortion tactics. Every lender listed on MYST is thoroughly vetted against RBI registries.",
      benefits: [
        "Only RBI-licensed scheduled entities",
        "Zero data resale or harassment calls",
        "DPDPA 2023 compliant data vault",
      ],
      icon: ShieldCheck,
      accent: "purple",
    },
  ];

  const additionalFeatures: {
    icon: typeof Zap;
    accent: AccentColor;
    title: string;
    desc: string;
  }[] = [
    {
      icon: Zap,
      accent: "amber",
      title: "Fast-Track Digital Disbursement",
      desc: "Lenders with direct Aadhaar/e-KYC paperless approval can disburse funds into your savings account within 2 hours.",
    },
    {
      icon: FileCheck,
      accent: "blue",
      title: "Automated Document Pre-Verification",
      desc: "Our automated checklist tells you exactly which bank statements, PAN, and salary slips are required before you apply.",
    },
    {
      icon: Layers,
      accent: "purple",
      title: "Debt Consolidation Advisory",
      desc: "Merge high-cost credit card bills and multiple loans into one single lower-interest EMI with our lender comparison engine.",
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#f8fafc] relative overflow-hidden border-t border-slate-100">
      
      {/* Decorative neutral background grid pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Upgraded Animated Dual-Tone Section Header */}
        <SectionHeading
          eyebrow="What We Offer"
          eyebrowIcon={<Cpu size={14} />}
          accent="teal"
          titlePrefix="Our Core "
          titleHighlight="Discovery Services"
          subtitle="From smart lender discovery to fraud-free direct bank applications, MYST provides all the tools you need for a stress-free borrowing experience."
        />

        {/* 3 Main Featured Services with Clean Full Images & Hover Summary */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {services.map((item, idx) => {
            const theme = ACCENT_THEMES[item.accent];
            return (
              <StaggerItem key={idx}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className={`h-full rounded-xl bg-white border border-slate-200/90 ${theme.cardHoverBorder} shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] hover:shadow-2xl transition-shadow duration-300 flex flex-col overflow-hidden group`}
                >
                  {/* Clean Full-Frame Unbadged Image Header with Hover Summary */}
                  <div className="relative aspect-[3/2] w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left">
                      <p className="text-xs text-white/95 font-medium leading-relaxed line-clamp-2 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        {item.description}
                      </p>
                      <p className="text-[11px] font-bold text-emerald-300 mt-1.5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                        {item.benefits[0]}
                      </p>
                    </div>
                  </div>

                  {/* Minimal Card Body */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <h3 className="text-lg sm:text-xl font-extrabold text-slate-950 group-hover:text-[#1a7a3c] transition-colors">
                      {item.title}
                    </h3>

                    <button
                      type="button"
                      onClick={handleAction}
                      className="w-full py-3 px-4 rounded-lg bg-gray-50 hover:bg-gradient-to-r hover:from-[#1a7a3c] hover:to-[#156330] text-[#1a7a3c] hover:text-white font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 group-hover:bg-gradient-to-r group-hover:from-[#1a7a3c] group-hover:to-[#156330] group-hover:text-white group-hover:shadow-[0_4px_14px_rgba(26,122,60,0.35)] cursor-pointer"
                    >
                      <span>Unlock This Service</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* 3 Additional Supporting Services with Soft Light-Tinted Icons */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {additionalFeatures.map((feat, i) => {
            const Icon = feat.icon;
            const theme = ACCENT_THEMES[feat.accent];
            return (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className={`h-full p-6 rounded-lg bg-white border border-slate-200/90 ${theme.cardHoverBorder} shadow-sm hover:shadow-xl transition-all flex items-start gap-4 group`}
                >
                  <div className={`w-12 h-12 rounded-lg border ${theme.iconBorder} ${theme.iconBg} ${theme.iconText} flex items-center justify-center flex-shrink-0 shadow-2xs group-hover:scale-105 transition-transform`}>
                    <Icon size={22} />
                  </div>
                  <div>
                    <h4 className="text-base font-extrabold text-slate-950 mb-1">
                      {feat.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                      {feat.desc}
                    </p>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

      </div>
    </section>
  );
}
