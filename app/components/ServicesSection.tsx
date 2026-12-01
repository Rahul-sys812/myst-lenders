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

        {/* 3 Main Featured Services with Colorful Icons & Stagger Motion */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {services.map((item, idx) => {
            const Icon = item.icon;
            const theme = ACCENT_THEMES[item.accent];
            return (
              <StaggerItem key={idx}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className={`h-full rounded-3xl bg-white border border-slate-200/90 ${theme.cardHoverBorder} shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] hover:shadow-2xl transition-shadow duration-300 flex flex-col overflow-hidden group`}
                >
                  {/* Image Header */}
                  <div className="relative h-56 sm:h-64 w-full bg-gray-50 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                    
                    {/* Colored Badge */}
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 rounded-full bg-white/95 backdrop-blur-md ${theme.iconText} text-xs font-extrabold shadow-sm border border-white`}>
                        {item.badge}
                      </span>
                    </div>

                    {/* Subtle Frosted Light Icon Badge */}
                    <div className={`absolute bottom-4 left-4 w-11 h-11 rounded-2xl bg-white/95 backdrop-blur-md flex items-center justify-center ${theme.iconText} shadow-lg border border-white/80 group-hover:scale-105 transition-transform`}>
                      <Icon size={20} />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <h3 className="text-xl font-extrabold text-slate-950 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-800 leading-relaxed font-medium">
                        {item.description}
                      </p>

                      {/* Benefit points */}
                      <div className="pt-2 space-y-2">
                        {item.benefits.map((b, bIdx) => (
                          <div key={bIdx} className="flex items-center gap-2 text-xs text-slate-900 font-semibold">
                            <span className={`w-1.5 h-1.5 rounded-full ${theme.dotBg} opacity-75 flex-shrink-0`} />
                            <span>{b}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100">
                      <button
                        type="button"
                        onClick={handleAction}
                        className="w-full py-3 px-4 rounded-xl bg-gray-50 hover:bg-gradient-to-r hover:from-[#1a7a3c] hover:to-[#156330] text-[#1a7a3c] hover:text-white font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 group-hover:bg-gradient-to-r group-hover:from-[#1a7a3c] group-hover:to-[#156330] group-hover:text-white group-hover:shadow-[0_4px_14px_rgba(26,122,60,0.35)] cursor-pointer"
                      >
                        <span>Unlock This Service</span>
                        <ArrowRight size={16} />
                      </button>
                    </div>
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
                  className={`h-full p-6 rounded-2xl bg-white border border-slate-200/90 ${theme.cardHoverBorder} shadow-sm hover:shadow-xl transition-all flex items-start gap-4 group`}
                >
                  <div className={`w-12 h-12 rounded-xl border ${theme.iconBorder} ${theme.iconBg} ${theme.iconText} flex items-center justify-center flex-shrink-0 shadow-2xs group-hover:scale-105 transition-transform`}>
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
