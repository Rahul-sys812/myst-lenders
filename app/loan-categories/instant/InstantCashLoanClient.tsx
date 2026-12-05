"use client";

import Link from "next/link";
import Image from "next/image";
import PageWrapper from "../../components/PageWrapper";
import SubpageHeader from "../../components/SubpageHeader";
import CategoryFaqAndLinks from "../../components/CategoryFaqAndLinks";
import { LOAN_CATEGORY_FAQS } from "../../data/faqs";
import { ShieldCheck, ArrowRight, Zap } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { ScrollReveal, AnimatedCtaBanner } from "../../components/MotionPrimitives";

export default function InstantCashLoanClient() {
  const { isLoggedIn, goToDashboard } = useAuth();
  return (
    <PageWrapper>
      <SubpageHeader
        title="Instant Cash & Micro Loans"
        subtitle="10-minute digital disbursal up to ₹1.5 Lakhs directly to your bank account via UPI / IMPS."
        tag="HIGH-SPEED EMERGENCY BORROWING"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Loan Categories", href: "/loan-categories" },
          { label: "Instant Cash Loans" },
        ]}
      />

      <section className="py-20 lg:py-28 bg-white relative">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono font-bold uppercase">
                <Zap size={14} className="text-slate-700" />
                24/7 PAPERLESS EMERGENCY TRANSFER
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-tight">
                Get Emergency Cash in 10 Minutes
              </h2>

              <p className="text-base text-gray-700 leading-relaxed">
                Facing an unexpected medical hospital bill, school admission deadline, or vehicle repair expense? Avoid dodgy Chinese loan apps that blackmail users. MYST matches you exclusively with licensed, RBI-registered micro-lending NBFCs (like MoneyView, KreditBee, Cashe, Navi) with transparent APRs and bank-grade security.
              </p>

              <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center font-mono">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">
                    INTEREST RATE
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-950">From 1.25%/mo</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">
                    MAX SANCTION
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-950">
                    Up to ₹1.5 Lakhs
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">
                    TRANSFER SPEED
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-950">10 Minutes</span>
                </div>
              </div>

              <div className="pt-2">
                {isLoggedIn ? (
                  <button
                    onClick={goToDashboard}
                    className="btn-shine group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_4px_18px_rgba(26,122,60,0.35)] hover:shadow-[0_6px_26px_rgba(26,122,60,0.48)] ring-1 ring-white/20 transition-all transform hover:-translate-y-0.5 active:scale-95 cursor-pointer overflow-hidden"
                  >
                    <span className="relative z-10">Check Instant Offers (Dashboard)</span>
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
                    <span className="relative z-10">Check Instant Eligibility (₹99)</span>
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
                  src="/images/loan-instant.jpg"
                  alt="Instant digital micro-loans up to ₹1.5 Lakhs with 10-minute transfer via RBI-registered NBFCs"
                  width={1200}
                  height={800}
                  className="object-cover w-full h-auto"
                />
              </div>
            </div>
          </div>

          <AnimatedCtaBanner
            eyebrow="RBI Digital Lending Guidelines 2026"
            title="100% Anti-Blackmail & RBI Sachet Compliance"
            description="All instant micro-lenders on MYST are legally forbidden from accessing your phone contacts, photo gallery, or location data."
            buttonLabel={isLoggedIn ? "View Instant Offers" : "Start Safe Discovery (₹99)"}
            onClick={isLoggedIn ? goToDashboard : undefined}
            href={isLoggedIn ? undefined : "/#home"}
            icon={<ShieldCheck size={24} />}
            variant="light"
            accent="emerald"
          />

          <CategoryFaqAndLinks
            categoryId="instant"
            categoryTitle="Instant Cash & Micro Loans"
            faqs={LOAN_CATEGORY_FAQS.instant}
          />
        </ScrollReveal>
      </section>
    </PageWrapper>
  );
}
