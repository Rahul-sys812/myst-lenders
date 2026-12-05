"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import PageWrapper from "../components/PageWrapper";
import SubpageHeader from "../components/SubpageHeader";
import {
  ArrowRight,
  Sparkles,
  Building2,
  Briefcase,
  Zap,
  User,
  Home,
  Coins,
  GraduationCap,
  Landmark,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { ALL_LOAN_CATEGORIES, type LoanCategoryItem } from "../data/loanCategories";
import { ACCENT_THEMES, SectionHeading, StaggerGrid, StaggerItem } from "../components/MotionPrimitives";

const ICON_MAP: Record<LoanCategoryItem["iconName"], typeof Briefcase> = {
  briefcase: Briefcase,
  building: Building2,
  zap: Zap,
  user: User,
  home: Home,
  coins: Coins,
  graduation: GraduationCap,
  landmark: Landmark,
};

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
              const Icon = ICON_MAP[cat.iconName];
              const theme = ACCENT_THEMES[cat.accent];
              return (
                <StaggerItem key={cat.id}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    className={`h-full rounded-3xl bg-white border border-gray-200/90 ${theme.cardHoverBorder} shadow-md hover:shadow-2xl transition-shadow duration-300 overflow-hidden flex flex-col group`}
                  >
                    <div className="relative h-60 w-full bg-gray-900 overflow-hidden">
                      <Image
                        src={cat.image}
                        alt={cat.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/30 to-transparent" />

                      <div className="absolute top-4 left-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 ${theme.iconText} text-xs font-extrabold shadow-md`}
                        >
                          <Icon size={12} />
                          {cat.badge}
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-6 right-6 text-white space-y-1">
                        <h3 className="text-2xl font-bold flex items-center gap-2">{cat.title}</h3>
                        <p className="text-xs text-emerald-200 font-medium">{cat.subtitle}</p>
                      </div>
                    </div>

                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                      <p className="text-sm text-gray-600 leading-relaxed font-medium">{cat.desc}</p>

                      <div
                        className={`grid grid-cols-3 divide-x divide-gray-200/60 p-4 rounded-2xl border text-center font-mono ${theme.pillBg} ${theme.pillBorder}`}
                      >
                        <div>
                          <span className="text-[10px] text-slate-600 uppercase tracking-wider block font-bold">
                            MAX LIMIT
                          </span>
                          <span className="text-sm font-black text-gray-900">{cat.maxAmount}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-600 uppercase tracking-wider block font-bold">
                            INTEREST
                          </span>
                          <span className={`text-sm font-black ${theme.iconText}`}>
                            {cat.interest.split(" ")[0]}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-600 uppercase tracking-wider block font-bold">
                            TENURE
                          </span>
                          <span className="text-sm font-black text-gray-900">{cat.tenure}</span>
                        </div>
                      </div>

                      <div className="pt-2 flex items-center gap-3">
                        <Link
                          href={cat.href}
                          className="flex-1 py-3.5 px-4 rounded-xl bg-gray-50 hover:bg-gradient-to-r hover:from-[#1a7a3c] hover:to-[#156330] text-gray-900 hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-2 border border-gray-200 hover:border-transparent hover:shadow-[0_4px_12px_rgba(26,122,60,0.3)]"
                        >
                          <span>View Full Details &amp; Criteria</span>
                          <ArrowRight size={14} />
                        </Link>
                        {isLoggedIn ? (
                          <button
                            onClick={goToDashboard}
                            className="btn-shine py-3.5 px-6 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:to-[#0f4a24] shadow-[0_4px_12px_rgba(26,122,60,0.35)] ring-1 ring-white/20 transform hover:-translate-y-0.5 active:scale-95 transition-all whitespace-nowrap cursor-pointer"
                          >
                            Apply Now
                          </button>
                        ) : (
                          <Link
                            href="/#home"
                            className="btn-shine py-3.5 px-6 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:to-[#0f4a24] shadow-[0_4px_12px_rgba(26,122,60,0.35)] ring-1 ring-white/20 transform hover:-translate-y-0.5 active:scale-95 transition-all whitespace-nowrap text-center"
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
