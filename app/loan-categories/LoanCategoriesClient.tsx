"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import PageWrapper from "../components/PageWrapper";
import SubpageHeader from "../components/SubpageHeader";
import {
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { ALL_LOAN_CATEGORIES } from "../data/loanCategories";
import { ACCENT_THEMES, SectionHeading, StaggerGrid, StaggerItem } from "../components/MotionPrimitives";

export default function LoanCategoriesClient() {
  const { isLoggedIn, goToDashboard } = useAuth();

  return (
    <PageWrapper>
      <SubpageHeader
        title="Loan Categories"
        subtitle="Explore our comprehensive suite of institutional loan products tailored to your exact profile."
        tag="RBI-VERIFIED BORROWING SOLUTIONS"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Loan Categories" },
        ]}
      />

      <section className="py-20 lg:py-28 bg-[#f8fbf9] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <SectionHeading
            eyebrow="Select Your Borrowing Requirement"
            eyebrowIcon={<Sparkles size={14} />}
            accent="emerald"
            titlePrefix="Institutional Loans "
            titleHighlight="Tailored to Your Profile"
            subtitle="Click any loan category to view comprehensive eligibility rules, document checklists, and matching banks."
            className="mb-0"
          />

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ALL_LOAN_CATEGORIES.map((cat) => {
              const theme = ACCENT_THEMES[cat.accent];
              return (
                <StaggerItem key={cat.id}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    className={`h-full rounded-xl bg-white border border-gray-200/90 ${theme.cardHoverBorder} shadow-md hover:shadow-2xl transition-shadow duration-300 overflow-hidden flex flex-col group`}
                  >
                    <div className="relative aspect-[3/2] w-full bg-slate-100 overflow-hidden">
                      <Image
                        src={cat.image}
                        alt={cat.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left">
                        <p className="text-[11px] font-bold text-emerald-300 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                          {cat.maxAmount} • {cat.interest.split(" ")[0]} • {cat.tenure}
                        </p>
                        <p className="text-xs text-white/95 font-medium line-clamp-2 mt-1 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                          {cat.desc}
                        </p>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-1 text-left">
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-[#1a7a3c] transition-colors">
                          {cat.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 font-medium line-clamp-1">
                          {cat.subtitle}
                        </p>
                      </div>

                      <div className="pt-1 flex items-center gap-3">
                        <Link
                          href={cat.href}
                          className="flex-1 py-3 px-4 rounded-lg bg-gray-50 hover:bg-gradient-to-r hover:from-[#1a7a3c] hover:to-[#156330] text-gray-900 hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-2 border border-gray-200 hover:border-transparent hover:shadow-[0_4px_12px_rgba(26,122,60,0.3)]"
                        >
                          <span>View Full Details</span>
                          <ArrowRight size={14} />
                        </Link>
                        {isLoggedIn ? (
                          <button
                            onClick={goToDashboard}
                            className="btn-shine py-3 px-6 rounded-lg font-bold text-xs text-white bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:to-[#0f4a24] shadow-[0_4px_12px_rgba(26,122,60,0.35)] ring-1 ring-white/20 transform hover:-translate-y-0.5 active:scale-95 transition-all whitespace-nowrap cursor-pointer"
                          >
                            Apply Now
                          </button>
                        ) : (
                          <Link
                            href="/#home"
                            className="btn-shine py-3 px-6 rounded-lg font-bold text-xs text-white bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:to-[#0f4a24] shadow-[0_4px_12px_rgba(26,122,60,0.35)] ring-1 ring-white/20 transform hover:-translate-y-0.5 active:scale-95 transition-all whitespace-nowrap text-center"
                          >
                            Apply Now
                          </Link>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>
    </PageWrapper>
  );
}
