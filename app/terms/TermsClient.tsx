"use client";

import Link from "next/link";
import PageWrapper from "../components/PageWrapper";
import SubpageHeader from "../components/SubpageHeader";
import { FileText, ShieldAlert, Award, Scale } from "lucide-react";
import { ScrollReveal } from "../components/MotionPrimitives";

export default function TermsClient() {
  return (
    <PageWrapper>
      <SubpageHeader
        title="Terms & Conditions"
        subtitle="User agreement governing the access and use of MYST digital lender discovery platform."
        tag="LEGAL USER AGREEMENT"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      <section className="py-16 lg:py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <ScrollReveal className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-slate-800 flex items-center justify-center flex-shrink-0">
              <Scale size={24} />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-gray-900">
                Lending Intermediary Status &amp; Regulatory Disclaimer
              </h2>
              <p className="text-xs sm:text-sm text-gray-700 font-medium mt-1">
                MYST Technologies Pvt. Ltd. operates exclusively as a technology-driven lending marketplace and discovery intermediary. We are not a bank, NBFC, or direct money lender.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal
            delay={0.1}
            className="prose prose-slate max-w-none text-gray-700 space-y-8 text-sm sm:text-base leading-relaxed"
          >
            <div>
              <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">
                Effective Date: January 1, 2025 • Last Updated: November 2026
              </p>
              <h2 className="text-2xl font-black text-gray-900 mt-3 mb-4">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing, browsing, registering on, or using the services provided by MYST Technologies Private Limited (&quot;MYST&quot;, &quot;Company&quot;, &quot;we&quot;, &quot;us&quot;), you acknowledge that you have read, understood, and unequivocally agreed to be legally bound by these Terms and Conditions (&quot;Terms&quot;) and our Privacy Policy. If you do not agree, you must immediately refrain from using the platform.
              </p>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center flex-shrink-0">
                  <FileText size={18} />
                </span>
                <span>2. Nature of Platform Services</span>
              </h2>
              <p className="mb-3">
                MYST provides an algorithmic risk profiling and lender discovery technology. Our software benchmarks applicant credentials against credit underwriting policies across 38+ RBI-registered Scheduled Commercial Banks and Non-Banking Financial Companies (NBFCs).
              </p>
              <p className="mb-3">
                <strong>Important Clarification:</strong>
              </p>
              <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
                <li>MYST does not underwrite, approve, reject, or disburse loans directly.</li>
                <li>
                  Credit sanction, interest rate determination, processing fees, documentation requirements, and tenure are solely and exclusively decided by the partner lending institutions.
                </li>
                <li>
                  Displaying pre-qualified matches on your dashboard does not constitute a guaranteed legal sanction of credit. Sanction is subject to final KYC verification and internal risk approval by the chosen lender.
                </li>
              </ul>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center flex-shrink-0">
                  <Award size={18} />
                </span>
                <span>3. ₹99 Assessment Fee &amp; 100% Refund Guarantee</span>
              </h2>
              <p className="mb-3">
                To maintain an uncompromised, zero-spam platform free from advertising bias or broker commissions, MYST charges a flat, nominal technology assessment fee of ₹99 (inclusive of GST).
              </p>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm">
                <strong>Zero-Match Refund Guarantee:</strong> If our matching engine determines that zero (0) RBI-registered lending institutions match your credit and income profile, you are entitled to a full 100% refund of the ₹99 assessment fee without any deduction within 7 business days. View our full{" "}
                <Link href="/refund-policy" className="font-bold underline text-[#1a7a3c]">
                  Refund Policy
                </Link>{" "}
                for detailed steps.
              </div>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center flex-shrink-0">
                  <ShieldAlert size={18} />
                </span>
                <span>4. Applicant Warrants &amp; Representations</span>
              </h2>
              <p className="mb-3">When using our platform, you legally warrant and represent that:</p>
              <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
                <li>You are an Indian citizen of at least 18 years of age possessing a valid PAN and mobile number.</li>
                <li>
                  All information provided during email OTP authentication and profile completion is true, accurate, current, and complete.
                </li>
                <li>
                  You will not upload forged salary slips, fraudulent GST returns, or false identification documents.
                </li>
                <li>
                  Submission of deceptive financial records will result in immediate blacklisting and may be reported to competent statutory authorities.
                </li>
              </ul>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center flex-shrink-0">
                  <Scale size={18} />
                </span>
                <span>5. Governing Law &amp; Jurisdiction</span>
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of the Republic of India. Any legal dispute, controversy, or claim arising out of or relating to these Terms or platform access shall be subject to the exclusive jurisdiction of the competent courts situated in Sirsa, Haryana.
              </p>
            </div>
          </ScrollReveal>

          <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link href="/" className="text-sm font-bold text-[#1a7a3c] hover:underline">
              ← Return to Home
            </Link>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <Link href="/privacy-policy" className="hover:text-emerald-700 transition-colors">
                Privacy Policy
              </Link>
              <span>•</span>
              <Link href="/refund-policy" className="hover:text-emerald-700 transition-colors">
                Refund Policy
              </Link>
              <span>•</span>
              <Link href="/grievance" className="hover:text-emerald-700 transition-colors">
                Grievance Officer
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
