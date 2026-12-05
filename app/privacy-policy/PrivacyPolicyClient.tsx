"use client";

import Link from "next/link";
import PageWrapper from "../components/PageWrapper";
import SubpageHeader from "../components/SubpageHeader";
import { ShieldCheck, Lock, EyeOff, Server, UserCheck, FileCheck } from "lucide-react";
import { ScrollReveal } from "../components/MotionPrimitives";

export default function PrivacyPolicyClient() {
  return (
    <PageWrapper>
      <SubpageHeader
        title="Privacy Policy"
        subtitle="Our commitment to safeguarding your sensitive personal and financial data under RBI & DPDPA standards."
        tag="DATA INTEGRITY & ENCRYPTION"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <section className="py-16 lg:py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <ScrollReveal className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-slate-800 flex items-center justify-center flex-shrink-0">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-gray-900">
                RBI Digital Lending Guidelines (2022) &amp; DPDPA 2023 Compliant
              </h2>
              <p className="text-xs sm:text-sm text-gray-700 font-medium mt-1">
                MYST Technologies Pvt. Ltd. never sells, monetizes, or shares your contact details with telemarketing call centers. Your profile is strictly evaluated against bank eligibility algorithms.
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
                1. Introduction &amp; Scope
              </h2>
              <p>
                MYST Technologies Private Limited (&quot;MYST&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) operates the digital lender discovery platform accessible via our web application. This Privacy Policy outlines our strict protocols regarding the collection, encryption, processing, and retention of personal data collected from prospective borrowers seeking pre-qualified loan matches.
              </p>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center flex-shrink-0">
                  <Lock size={18} />
                </span>
                <span>2. Information We Collect</span>
              </h2>
              <p className="mb-3">
                To execute algorithmic eligibility matching across our 38+ RBI-regulated bank and NBFC partners, we collect only essential, purposefully limited borrower data:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
                <li>
                  <strong>Identity &amp; KYC Details:</strong> Full Legal Name, Date of Birth, Gender, PAN (Permanent Account Number), and Aadhaar number (masked/encrypted).
                </li>
                <li>
                  <strong>Contact Information:</strong> Verified Email Address (authenticated via 6-digit Email OTP) and optional Mobile Number.
                </li>
                <li>
                  <strong>Income &amp; Employment Data:</strong> Employment Type (Salaried vs. Self-Employed/MSME), Monthly In-Hand Salary / Annual Business Turnover, Primary Salary Account Bank, and Existing Monthly EMIs.
                </li>
                <li>
                  <strong>Borrowing Requirement:</strong> Desired Loan Amount and Preferred Tenure.
                </li>
                <li>
                  <strong>Technical Data:</strong> Browser user-agent, IP address, and transaction timestamp for audit log compliance under the Information Technology Act, 2000.
                </li>
              </ul>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center flex-shrink-0">
                  <Server size={18} />
                </span>
                <span>3. Purpose of Data Processing</span>
              </h2>
              <p className="mb-3">
                Your data is processed strictly for the following lawful purposes:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
                <li>
                  To calculate borrowing capacity and match your risk profile with verified Scheduled Commercial Banks and NBFC underwriting criteria.
                </li>
                <li>
                  To process the flat ₹99 technology assessment fee via authorized, PCI-DSS compliant payment gateways (Razorpay).
                </li>
                <li>
                  To generate direct, encrypted application sanction redirects to official banking portals, eliminating unauthorized middleman brokers.
                </li>
                <li>
                  To prevent identity theft, financial fraud, and duplicate profile submissions.
                </li>
              </ul>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center flex-shrink-0">
                  <EyeOff size={18} />
                </span>
                <span>4. Zero Telemarketing &amp; Spam Guarantee</span>
              </h2>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm">
                <strong>Our Anti-Spam Pledge:</strong> Unlike traditional loan aggregator portals, MYST does not broadcast your mobile phone number to open call centers, DSA agent pools, or bulk SMS blast networks. You will never receive unsolicited sales calls as a result of using MYST.
              </div>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center flex-shrink-0">
                  <UserCheck size={18} />
                </span>
                <span>5. User Rights &amp; Data Erasure</span>
              </h2>
              <p className="mb-3">
                Under the Digital Personal Data Protection Act (DPDPA 2023), you hold complete ownership of your personal data:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
                <li>
                  <strong>Right to Withdraw Consent:</strong> You may revoke consent for lender discovery at any time.
                </li>
                <li>
                  <strong>Right to Data Erasure (Right to be Forgotten):</strong> You may request complete deletion of your profile and data records from our secure servers by emailing{" "}
                  <span className="font-mono text-slate-900 font-semibold">contact@mystmoney.in</span>. Requests are processed within 48 business hours.
                </li>
                <li>
                  <strong>Right of Rectification:</strong> You may update or correct inaccurate profile details from your borrower dashboard.
                </li>
              </ul>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center flex-shrink-0">
                  <FileCheck size={18} />
                </span>
                <span>6. Grievance &amp; Nodal Officer</span>
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                In compliance with the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 and RBI Digital Lending Directives, the details of our Grievance Redressal Officer are as follows:
              </p>
              <div className="mt-3 p-4 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm font-mono space-y-1 text-gray-800">
                <p><strong>Name:</strong> Mr. Raghavan Nair</p>
                <p><strong>Designation:</strong> Chief Compliance &amp; Grievance Redressal Officer</p>
                <p><strong>Entity:</strong> MYST Technologies Pvt. Ltd.</p>
                <p><strong>Registered Office:</strong> 167, Rattakhera, PO Kuttabadh, Sirsa, Haryana, 125055, India</p>
                <p><strong>Email:</strong> contact@mystmoney.in</p>
                <p><strong>Support Desk:</strong> +91 9467101648 (Mon - Sat, 9:30 AM to 6:30 PM IST)</p>
              </div>
            </div>
          </ScrollReveal>

          <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link href="/" className="text-sm font-bold text-[#1a7a3c] hover:underline">
              ← Return to Home
            </Link>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <Link href="/terms" className="hover:text-emerald-700 transition-colors">
                Terms of Service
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
