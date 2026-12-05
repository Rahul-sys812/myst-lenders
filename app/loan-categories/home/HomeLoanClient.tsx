"use client";

import Link from "next/link";
import Image from "next/image";
import PageWrapper from "../../components/PageWrapper";
import SubpageHeader from "../../components/SubpageHeader";
import CategoryFaqAndLinks from "../../components/CategoryFaqAndLinks";
import { LOAN_CATEGORY_FAQS } from "../../data/faqs";
import { CheckCircle2, ArrowRight, Percent, Award, Sparkles } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { ScrollReveal } from "../../components/MotionPrimitives";

export default function HomeLoanClient() {
  const { isLoggedIn, goToDashboard } = useAuth();
  return (
    <PageWrapper>
      <SubpageHeader
        title="Home Loans & Balance Transfer"
        subtitle="Lowest interest home loans starting from 8.35% p.a. with up to 30 years repayment tenure."
        tag="HOUSING MONEY SOLUTIONS"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Loan Categories", href: "/loan-categories" },
          { label: "Home Loans" },
        ]}
      />

      <section className="py-20 lg:py-28 bg-white relative">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono font-bold uppercase">
                <Sparkles size={14} className="text-slate-700" />
                HOUSING PURCHASE &amp; BALANCE TRANSFER
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-tight">
                Turn Your Dream Home Into Reality
              </h2>

              <p className="text-base text-gray-700 leading-relaxed">
                Whether you are purchasing a ready-to-move apartment, constructing on a residential plot, or seeking to reduce your current home loan EMI via balance transfer, MYST connects you with leading housing money institutions (SBI, HDFC, ICICI, LIC Housing Finance, and Kotak) offering minimal processing fees and zero prepayment penalties.
              </p>

              <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center font-mono">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">
                    INTEREST RATE
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-950">
                    From 8.35% p.a.
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">
                    MAX SANCTION
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-950">
                    Up to ₹5 Crores
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">
                    MAX TENURE
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-950">
                    Up to 30 Years
                  </span>
                </div>
              </div>

              <div className="pt-2">
                {isLoggedIn ? (
                  <button
                    onClick={goToDashboard}
                    className="btn-shine group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_4px_18px_rgba(26,122,60,0.35)] hover:shadow-[0_6px_26px_rgba(26,122,60,0.48)] ring-1 ring-white/20 transition-all transform hover:-translate-y-0.5 active:scale-95 cursor-pointer overflow-hidden"
                  >
                    <span className="relative z-10">Check Home Loan Lenders (Dashboard)</span>
                    <ArrowRight
                      size={16}
                      className="relative z-10 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </button>
                ) : (
                  <Link
                    href="/#home"
                    className="btn-shine group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_4px_18px_rgba(26,122,60,0.35)] hover:shadow-[0_6px_26px_rgba(26,122,60,0.48)] ring-1 ring-white/20 transition-all transform hover:-translate-y-0.5 active:scale-95 overflow-hidden"
                  >
                    <span className="relative z-10">Check Home Loan Eligibility (₹99)</span>
                    <ArrowRight
                      size={16}
                      className="relative z-10 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-2xl relative bg-gray-900">
                <Image
                  src="/images/loan-home.jpg"
                  alt="Residential home loan and balance transfer financing from 8.35% p.a. in India"
                  width={1200}
                  height={800}
                  className="object-cover w-full h-auto"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-gray-100">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center">
                <CheckCircle2 size={20} />
              </div>
              <h3 className="text-base font-bold text-gray-900">Up to 80-90% Property Funding</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Maximize purchasing power with high Loan-to-Value (LTV) ratios based on formal bank property valuation.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center">
                <Percent size={20} />
              </div>
              <h3 className="text-base font-bold text-gray-900">Tax Deductions under 80C &amp; 24(b)</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Save up to ₹3.5 Lakhs annually in tax deductions on both principal repayment and interest payments.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center">
                <Award size={20} />
              </div>
              <h3 className="text-base font-bold text-gray-900">Seamless Balance Transfer</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Switch your high-interest existing home loan to a lower ROI bank with top-up loan facility.
              </p>
            </div>
          </div>

          <CategoryFaqAndLinks
            categoryId="home"
            categoryTitle="Home Loans & Balance Transfer"
            faqs={LOAN_CATEGORY_FAQS.home}
          />
        </ScrollReveal>
      </section>
    </PageWrapper>
  );
}
