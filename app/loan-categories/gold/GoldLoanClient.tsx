"use client";

import Link from "next/link";
import Image from "next/image";
import PageWrapper from "../../components/PageWrapper";
import SubpageHeader from "../../components/SubpageHeader";
import CategoryFaqAndLinks from "../../components/CategoryFaqAndLinks";
import { LOAN_CATEGORY_FAQS } from "../../data/faqs";
import { CheckCircle2, ShieldCheck, ArrowRight, Award, Sparkles } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { ScrollReveal } from "../../components/MotionPrimitives";

export default function GoldLoanClient() {
  const { isLoggedIn, goToDashboard } = useAuth();
  return (
    <PageWrapper>
      <SubpageHeader
        title="Gold Loans & Asset Backed Money"
        subtitle="Instant liquidity against physical gold jewelry with lowest rates from 0.79% per month."
        tag="IMMEDIATE GOLD FINANCING"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Loan Categories", href: "/loan-categories" },
          { label: "Gold Loans" },
        ]}
      />

      <section className="py-20 lg:py-28 bg-white relative">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono font-bold uppercase">
                <Sparkles size={14} className="text-slate-700" />
                INSTANT DISBURSAL • ZERO CIBIL REQUIREMENT
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-tight">
                Unlock Cash Value From Your Gold Ornaments
              </h2>

              <p className="text-base text-gray-700 leading-relaxed">
                Need urgent funding without income proofs or credit score hurdles? Gold loans provide instant liquidity secured by your 18k to 24k gold jewelry. Partnered with RBI-regulated gold loan NBFCs and banks (Muthoot, Manappuram, SBI, and HDFC), we ensure 100% secure vault storage and maximum per-gram valuation.
              </p>

              <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center font-mono">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">
                    MONTHLY ROI
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-950">
                    From 0.79% p.m.
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">
                    LTV RATIO
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-950">
                    Up to 75% Value
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">
                    TIME TO CASH
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-950">
                    Under 30 Mins
                  </span>
                </div>
              </div>

              <div className="pt-2">
                {isLoggedIn ? (
                  <button
                    onClick={goToDashboard}
                    className="btn-shine group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_4px_18px_rgba(26,122,60,0.35)] hover:shadow-[0_6px_26px_rgba(26,122,60,0.48)] ring-1 ring-white/20 transition-all transform hover:-translate-y-0.5 active:scale-95 cursor-pointer overflow-hidden"
                  >
                    <span className="relative z-10">Check Gold Loan Lenders (Dashboard)</span>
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
                    <span className="relative z-10">Check Gold Loan Eligibility (₹99)</span>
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
                  src="/images/loan-gold.jpg"
                  alt="Secured gold loan against 18k to 24k ornaments with insured vault custody"
                  width={1024}
                  height={683}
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
              <h3 className="text-base font-bold text-gray-900">Zero Income Proof Needed</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Appraisal is strictly based on gold purity (karat weight). No ITR, salary slips, or balance sheets required.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center">
                <ShieldCheck size={20} />
              </div>
              <h3 className="text-base font-bold text-gray-900">Insured Bank Vault Storage</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Your gold assets are held in fireproof, 24/7 guarded bank vaults with 100% complimentary insurance coverage.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center">
                <Award size={20} />
              </div>
              <h3 className="text-base font-bold text-gray-900">Flexible Repayment Bullet Plans</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Choose monthly interest-only payments, quarterly settlements, or bullet closure at end of tenure.
              </p>
            </div>
          </div>

          <CategoryFaqAndLinks
            categoryId="gold"
            categoryTitle="Gold Loans"
            faqs={LOAN_CATEGORY_FAQS.gold}
          />
        </ScrollReveal>
      </section>
    </PageWrapper>
  );
}
