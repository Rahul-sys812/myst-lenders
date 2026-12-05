"use client";

import Link from "next/link";
import Image from "next/image";
import PageWrapper from "../../components/PageWrapper";
import SubpageHeader from "../../components/SubpageHeader";
import CategoryFaqAndLinks from "../../components/CategoryFaqAndLinks";
import { LOAN_CATEGORY_FAQS } from "../../data/faqs";
import { CheckCircle2, Clock, FileText, ArrowRight, Sparkles } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { ScrollReveal } from "../../components/MotionPrimitives";

export default function SalariedLoanClient() {
  const { isLoggedIn, goToDashboard } = useAuth();
  return (
    <PageWrapper>
      <SubpageHeader
        title="Salaried Personal Loans"
        subtitle="Preferential interest rates starting at 10.49% p.a. for full-time corporate, MNC, and government employees."
        tag="INSTITUTIONAL SALARIED MONEY"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Loan Categories", href: "/loan-categories" },
          { label: "Salaried Loans" },
        ]}
      />

      <section className="py-20 lg:py-28 bg-white relative">
        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono font-bold uppercase">
                <Sparkles size={14} className="text-slate-700" />
                CORPORATE EMPLOYEE SPECIAL PROGRAM
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-tight">
                Unlock Fast, Low-Interest Salaried Credit
              </h2>

              <p className="text-base text-gray-700 leading-relaxed">
                If you receive a regular monthly paycheck via bank transfer, you qualify for the lowest personal loan interest rates in India. MYST connects your salary profile directly with top-tier Scheduled Commercial Banks (HDFC, ICICI, Kotak, Axis, SBI) that offer automated e-KYC approvals and zero physical documentation.
              </p>

              <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center font-mono">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">
                    INTEREST RATE
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-950">
                    10.49% - 14.5%
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">
                    MAX SANCTION
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-950">
                    Up to ₹40 Lakhs
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider block">
                    DISBURSAL TIME
                  </span>
                  <span className="text-base sm:text-lg font-black text-slate-950">
                    2 to 4 Hours
                  </span>
                </div>
              </div>

              <div className="pt-2">
                {isLoggedIn ? (
                  <button
                    onClick={goToDashboard}
                    className="btn-shine group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#1a7a3c] via-[#1e8a44] to-[#156330] hover:from-[#156330] hover:via-[#1a7a3c] hover:to-[#0f4a24] shadow-[0_4px_18px_rgba(26,122,60,0.35)] hover:shadow-[0_6px_26px_rgba(26,122,60,0.48)] ring-1 ring-white/20 transition-all transform hover:-translate-y-0.5 active:scale-95 cursor-pointer overflow-hidden"
                  >
                    <span className="relative z-10">Check Salaried Offers (Dashboard)</span>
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
                    <span className="relative z-10">Check Salaried Eligibility (₹99)</span>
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
                  src="/images/loan-salaried.jpg"
                  alt="Salaried personal loan matching with corporate rates from 10.49% p.a. across Indian banks"
                  width={1200}
                  height={800}
                  className="object-cover w-full h-auto"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-gray-100">
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-800 flex items-center justify-center shadow-2xs">
                  <Clock size={20} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Eligibility Criteria</h3>
              </div>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-slate-600 flex-shrink-0" />
                  <span>
                    <strong>Net Monthly Salary:</strong> Minimum ₹20,000 in your bank account
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-slate-600 flex-shrink-0" />
                  <span>
                    <strong>Age Requirement:</strong> 21 to 58 years at the time of application
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-slate-600 flex-shrink-0" />
                  <span>
                    <strong>Employment Vintage:</strong> Minimum 6 months at current firm
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-slate-600 flex-shrink-0" />
                  <span>
                    <strong>CIBIL Score:</strong> 680 or higher (special programs for first-timers)
                  </span>
                </li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-800 flex items-center justify-center shadow-2xs">
                  <FileText size={20} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Required Documents</h3>
              </div>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-slate-600 flex-shrink-0" />
                  <span>
                    <strong>Identity &amp; Address:</strong> PAN Card &amp; Aadhaar linked with mobile
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-slate-600 flex-shrink-0" />
                  <span>
                    <strong>Salary Proof:</strong> Latest 3 months salary pay slips (PDF)
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-slate-600 flex-shrink-0" />
                  <span>
                    <strong>Banking Proof:</strong> Last 6 months bank statement showing salary credits
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={16} className="text-slate-600 flex-shrink-0" />
                  <span>
                    <strong>Corporate Proof:</strong> Company ID card or official work email OTP
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <CategoryFaqAndLinks
            categoryId="salaried"
            categoryTitle="Salaried Personal Loans"
            faqs={LOAN_CATEGORY_FAQS.salaried}
          />
        </ScrollReveal>
      </section>
    </PageWrapper>
  );
}
