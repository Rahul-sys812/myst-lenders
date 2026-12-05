"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles, CheckCircle2, Briefcase, Building2, Zap, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
  ACCENT_THEMES,
  AccentColor,
  SectionHeading,
  StaggerGrid,
  StaggerItem,
  AnimatedCtaBanner,
} from "./MotionPrimitives";

interface LoanCategoriesProps {
  onSelectCategory: (categoryId: string) => void;
}

export default function LoanCategories({ onSelectCategory }: LoanCategoriesProps) {
  const { isLoggedIn, goToDashboard } = useAuth();
  const categories: {
    id: string;
    title: string;
    subtitle: string;
    image: string;
    maxAmount: string;
    interest: string;
    tenure: string;
    features: string[];
    badge: string;
    accent: AccentColor;
    icon: typeof Briefcase;
    buttonHover: string;
  }[] = [
    {
      id: "salaried",
      title: "Salaried Loans",
      subtitle: "For Corporate & Govt. Employees",
      image: "/images/loan-salaried.jpg",
      maxAmount: "Up to ₹40 Lakhs",
      interest: "From 10.49% p.a.",
      tenure: "12 to 72 Months",
      features: ["Minimal documentation", "Special corporate rates", "Same-day e-approval"],
      badge: "Lowest Interest",
      accent: "emerald",
      icon: Briefcase,
      buttonHover:
        "hover:bg-[#1a7a3c] group-hover:bg-[#1a7a3c] group-hover:shadow-[0_4px_12px_rgba(26,122,60,0.28)]",
    },
    {
      id: "business",
      title: "Self Employed / MSME",
      subtitle: "For Business Owners & Retailers",
      image: "/images/loan-business.jpg",
      maxAmount: "Up to ₹1.5 Crores",
      interest: "From 13.50% p.a.",
      tenure: "12 to 84 Months",
      features: ["Collateral-free options", "Working capital & term loans", "GST & ITR based appraisal"],
      badge: "High Loan Limit",
      accent: "blue",
      icon: Building2,
      buttonHover:
        "hover:bg-[#1a7a3c] group-hover:bg-[#1a7a3c] group-hover:shadow-[0_4px_12px_rgba(26,122,60,0.28)]",
    },
    {
      id: "instant",
      title: "Instant Cash Loans",
      subtitle: "For Urgent Emergencies",
      image: "/images/loan-instant.jpg",
      maxAmount: "Up to ₹1.5 Lakhs",
      interest: "From 1.25% p.m.",
      tenure: "3 to 24 Months",
      features: ["10-Minute paperless transfer", "24/7 instant disbursal", "No physical paperwork"],
      badge: "Fastest Transfer",
      accent: "teal",
      icon: Zap,
      buttonHover:
        "hover:bg-[#1a7a3c] group-hover:bg-[#1a7a3c] group-hover:shadow-[0_4px_12px_rgba(26,122,60,0.28)]",
    },
    {
      id: "personal",
      title: "Personal / General Loans",
      subtitle: "For Medical, Travel & Events",
      image: "/images/loan-personal.jpg",
      maxAmount: "Up to ₹25 Lakhs",
      interest: "From 10.99% p.a.",
      tenure: "12 to 60 Months",
      features: ["No end-use restrictions", "Flexible part-payment options", "Pre-approved bank offers"],
      badge: "All-Purpose",
      accent: "purple",
      icon: User,
      buttonHover:
        "hover:bg-[#1a7a3c] group-hover:bg-[#1a7a3c] group-hover:shadow-[0_4px_12px_rgba(26,122,60,0.28)]",
    },
  ];

  return (
    <section id="loan-categories" className="py-20 lg:py-24 bg-white relative border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upgraded Animated Dual-Tone Section Header */}
        <SectionHeading
          eyebrow="Diverse Financing Solutions"
          eyebrowIcon={<Sparkles size={14} />}
          accent="emerald"
          titlePrefix="Explore Tailored "
          titleHighlight="Loan Categories"
          subtitle="Whether you receive a monthly paycheck or run your own enterprise, we match your unique profile with the best RBI-approved institutions."
        />

        {/* 4 Cards with Real Images, Vibrant Color Badges & Stagger Animation */}
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {categories.map((cat) => {
            const theme = ACCENT_THEMES[cat.accent];
            const CatIcon = cat.icon;
            return (
              <StaggerItem key={cat.id}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className={`h-full rounded-3xl bg-white border border-slate-200/90 ${theme.cardHoverBorder} shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] hover:shadow-2xl transition-shadow duration-300 flex flex-col overflow-hidden group`}
                >
                  {/* Card Image */}
                  <div className="relative h-48 w-full bg-gray-100 overflow-hidden">
                    <Image
                      src={cat.image}
                      alt={cat.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                    
                    {/* Colored Badge */}
                    <div className="absolute top-3.5 left-3.5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md ${theme.iconText} border border-white text-xs font-extrabold shadow-sm`}
                      >
                        <CatIcon size={12} />
                        <span>{cat.badge}</span>
                      </span>
                    </div>

                    {/* Subtitle bottom banner */}
                    <div className="absolute bottom-3 left-3.5 right-3.5 text-left">
                      <span className="text-[11px] font-semibold text-white/95 drop-shadow-sm">
                        {cat.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    
                    <div className="space-y-3">
                      <h3 className="text-xl font-extrabold text-slate-950 transition-colors">
                        {cat.title}
                      </h3>

                      {/* Highlights Bar */}
                      <div className="p-3 rounded-xl border border-slate-200/80 bg-slate-50/80 space-y-1 text-left">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-slate-600 font-medium">Loan Limit:</span>
                          <span className="font-extrabold text-slate-950">{cat.maxAmount}</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-slate-600 font-medium">Interest:</span>
                          <span className="font-extrabold text-slate-950">{cat.interest}</span>
                        </div>
                      </div>

                      {/* Bullet features */}
                      <div className="space-y-1.5 pt-1 text-left">
                        {cat.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                            <CheckCircle2 size={14} className={`${theme.iconText} flex-shrink-0`} />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Explore / Apply Button */}
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onSelectCategory(cat.id)}
                        className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs bg-gray-50 text-gray-800 hover:text-white border border-gray-200 hover:border-transparent group-hover:border-transparent group-hover:text-white transition-all duration-200 flex items-center justify-center gap-1.5 shadow-xs cursor-pointer ${cat.buttonHover}`}
                      >
                        <span>Check Eligibility</span>
                        <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>

                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        <div className="text-center mb-10">
          <Link
            href="/loan-categories"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1a7a3c] hover:underline"
          >
            <span>Explore all 8 loan categories (Home, Gold, Education &amp; LAP included)</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Animated Bottom Trust CTA Banner */}
        <AnimatedCtaBanner
          eyebrow="Zero Spam • 100% RBI Regulated Partners"
          title="100% Data Protection Guarantee"
          description="We only match your profile with RBI-registered lenders. No spam calls. No data selling."
          buttonLabel="Find My Loan Now"
          onClick={() => {
            if (isLoggedIn) {
              goToDashboard();
            } else {
              onSelectCategory("salaried");
            }
          }}
          icon={<ShieldCheck size={24} />}
          variant="light"
          accent="emerald"
        />

      </div>
    </section>
  );
}
