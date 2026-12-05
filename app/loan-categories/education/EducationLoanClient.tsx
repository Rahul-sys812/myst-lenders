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

export default function EducationLoanClient() {
  const { isLoggedIn, goToDashboard } = useAuth();
  return (
    <PageWrapper>
      <SubpageHeader
        title="Education Loans for Higher Studies"
        subtitle="Fuel your academic ambitions across premier Indian institutes and top international universities."
        tag="STUDENT ACADEMIC FINANCING"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Loan Categories", href: "/loan-categories" },
          { label: "Education Loans" },
        ]}
      />

      <section className="py-20 lg:py-28 bg-white relative">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono font-bold uppercase">
                <Sparkles size={14} className="text-slate-700" />
                DOMESTIC &amp; OVERSEAS STUDIES
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-tight">
                Fund Your Higher Education With Flexible Repayment
              </h2>

              <p className="text-base text-gray-700 leading-relaxed">
                Empowering students to pursue STEM, MBA, Medicine, and vocational degrees in India (IIT, IIM, BITS) and abroad (USA, UK, Canada, Germany). Enjoy extended moratorium periods where repayments start only after course completion and employment placement.
              </p>

              <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center font-mono">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">
                    INTEREST RATE
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-950">
                    From 9.25% p.a.
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">
                    MAX SANCTION
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-950">
                    Up to ₹1.5 Crores
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">
                    MORATORIUM
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-950">
                    Course + 1 Year
                  </span>
                </div>
              </div>

              <div className="pt-2">
                {isLoggedIn ? (
                  <button
                    onClick={goToDashboard}
                    className="btn-shine group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_4px_18px_rgba(26,122,60,0.35)] hover:shadow-[0_6px_26px_rgba(26,122,60,0.48)] ring-1 ring-white/20 transition-all transform hover:-translate-y-0.5 active:scale-95 cursor-pointer overflow-hidden"
                  >
                    <span className="relative z-10">Check Education Lenders (Dashboard)</span>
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
                    <span className="relative z-10">Check Education Loan Eligibility (₹99)</span>
                    <ArrowRight
                      size={16}
                      className="relative z-10 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-2xl relative bg-gray-900 max-h-[480px]">
                <Image
                  src="/images/loan-education.jpg"
                  alt="Education loan financing up to ₹1.5 Crores for domestic and overseas higher studies"
                  width={1200}
                  height={1800}
                  className="object-cover w-full h-full max-h-[480px]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-gray-100">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center">
                <CheckCircle2 size={20} />
              </div>
              <h3 className="text-base font-bold text-gray-900">
                Collateral-Free up to ₹7.5 Lakhs
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Eligible under the Credit Guarantee Fund Scheme for Education Loans (CGFSEL) with zero tangible security.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center">
                <Percent size={20} />
              </div>
              <h3 className="text-base font-bold text-gray-900">Section 80E Tax Benefits</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                100% tax deduction on the full interest paid for up to 8 consecutive financial years.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3 hover:shadow-md transition-all">
              <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center">
                <Award size={20} />
              </div>
              <h3 className="text-base font-bold text-gray-900">100% Comprehensive Coverage</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Covers tuition fees, hostel accommodation, exam charges, laptop, and round-trip flight tickets.
              </p>
            </div>
          </div>

          <CategoryFaqAndLinks
            categoryId="education"
            categoryTitle="Education Loans"
            faqs={LOAN_CATEGORY_FAQS.education}
          />
        </ScrollReveal>
      </section>
    </PageWrapper>
  );
}
