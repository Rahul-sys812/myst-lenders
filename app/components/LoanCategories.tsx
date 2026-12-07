"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles, Briefcase, Building2, Zap, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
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

        {/* 4 Clean Full-Image Cards with Concise Titles & Hover Detail Reveal */}
        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {categories.map((cat) => {
            return (
              <StaggerItem key={cat.id}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  className="h-full rounded-xl bg-white border border-slate-200/90 hover:border-emerald-300 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] hover:shadow-2xl transition-shadow duration-300 flex flex-col overflow-hidden group"
                >
                  {/* Full-Frame Unbadged 3:2 Image with Hover-Only Preview */}
                  <div className="relative aspect-[3/2] w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={cat.image}
                      alt={cat.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-left">
                      <p className="text-[11px] font-bold text-emerald-300 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        {cat.maxAmount} • {cat.interest}
                      </p>
                      <p className="text-xs text-white/95 font-medium line-clamp-2 mt-0.5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                        {cat.features[0]} • {cat.features[1]}
                      </p>
                    </div>
                  </div>

                  {/* Minimal Card Content */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-1 text-left">
                      <h3 className="text-lg font-extrabold text-slate-950 group-hover:text-[#1a7a3c] transition-colors">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-slate-600 font-medium line-clamp-1">
                        {cat.subtitle}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectCategory(cat.id)}
                      className={`w-full py-2.5 px-4 rounded-lg font-bold text-xs bg-gray-50 text-gray-800 hover:text-white border border-gray-200 hover:border-transparent group-hover:border-transparent group-hover:text-white transition-all duration-200 flex items-center justify-center gap-1.5 shadow-xs cursor-pointer ${cat.buttonHover}`}
                    >
                      <span>Check Eligibility</span>
                      <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                    </button>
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
