"use client";

import Link from "next/link";
import PageWrapper from "../components/PageWrapper";
import SubpageHeader from "../components/SubpageHeader";
import { ShieldCheck, Lock, Key, Server, EyeOff, Award } from "lucide-react";
import { ScrollReveal, StaggerGrid, StaggerItem } from "../components/MotionPrimitives";

export default function SecurityClient() {
  return (
    <PageWrapper>
      <SubpageHeader
        title="Security & Data Encryption"
        subtitle="Institutional-grade cryptographic safeguards protecting Indian borrower data at every layer."
        tag="256-BIT BANK GRADE SECURITY"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Security & Encryption" },
        ]}
      />

      <section className="py-16 lg:py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <StaggerItem>
              <div className="h-full p-6 rounded-2xl bg-slate-50 border border-slate-200/90 text-center space-y-2 hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-xl bg-emerald-50/80 border border-emerald-200/75 text-emerald-600 flex items-center justify-center mx-auto">
                  <Lock size={22} />
                </div>
                <h2 className="text-sm font-extrabold text-gray-900">256-Bit TLS 1.3</h2>
                <p className="text-xs text-gray-600 font-medium">
                  End-to-end data encryption in transit &amp; at rest
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full p-6 rounded-2xl bg-slate-50 border border-slate-200/90 text-center space-y-2 hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-xl bg-sky-50/80 border border-sky-200/75 text-sky-600 flex items-center justify-center mx-auto">
                  <ShieldCheck size={22} />
                </div>
                <h2 className="text-sm font-extrabold text-gray-900">PCI-DSS Level 1</h2>
                <p className="text-xs text-gray-600 font-medium">
                  Certified payment tokens via Razorpay Escrow
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="h-full p-6 rounded-2xl bg-slate-50 border border-slate-200/90 text-center space-y-2 hover:shadow-lg transition-all">
                <div className="w-12 h-12 rounded-xl bg-teal-50/80 border border-teal-200/75 text-teal-600 flex items-center justify-center mx-auto">
                  <EyeOff size={22} />
                </div>
                <h2 className="text-sm font-extrabold text-gray-900">Zero Data Selling</h2>
                <p className="text-xs text-gray-600 font-medium">
                  100% immune from broker telemarketing spam
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>

          <ScrollReveal className="prose prose-slate max-w-none text-gray-700 space-y-8 text-sm sm:text-base leading-relaxed">
            <div>
              <h2 className="text-2xl font-black text-gray-900 mb-4">
                Institutional Data{" "}
                <span className="bg-gradient-to-r from-[#1a7a3c] to-teal-600 bg-clip-text text-transparent">
                  Architecture
                </span>
              </h2>
              <p>
                At MYST Technologies, your sensitive financial records—including PAN, monthly income, and salary bank details—are treated with the highest security clearance. We engineer our platform in alignment with Reserve Bank of India (RBI) Cyber Security Guidelines and ISO/IEC 27001 data protection frameworks.
              </p>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-emerald-50/80 border border-emerald-200/75 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <Key size={18} />
                </span>
                <span>1. Cryptographic Encryption Protocols</span>
              </h3>
              <p className="mb-3">
                All communications between your mobile device/browser and our matching servers are secured with Transport Layer Security (TLS 1.3) with SHA-256 cipher suites. At rest, applicant profile records are encrypted using AES-256 bit hardware security modules (HSMs).
              </p>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-sky-50/80 border border-sky-200/75 text-sky-600 flex items-center justify-center flex-shrink-0">
                  <Server size={18} />
                </span>
                <span>2. Server Isolation &amp; Tier-4 Indian Data Centers</span>
              </h3>
              <p className="mb-3">
                All application servers and cloud databases are hosted exclusively within MeitY-empanelled Tier-4 data centers physically located in Mumbai, India. We do not store or mirror borrower financial data on foreign servers, complying strictly with RBI local data residency mandates.
              </p>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-teal-50/80 border border-teal-200/75 text-teal-600 flex items-center justify-center flex-shrink-0">
                  <Award size={18} />
                </span>
                <span>3. Secure Payment Infrastructure (Razorpay)</span>
              </h3>
              <p className="mb-3">
                When you pay the nominal ₹99 assessment fee, your payment details (credit/debit card numbers, UPI PINs, or NetBanking passwords) are never stored on MYST servers. All transactions execute over Razorpay’s PCI-DSS Level 1 compliant payment gateway with dual-factor 3D Secure authentication.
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
              <Link href="/terms" className="hover:text-emerald-700 transition-colors">
                Terms of Service
              </Link>
              <span>•</span>
              <Link href="/refund-policy" className="hover:text-emerald-700 transition-colors">
                Refund Policy
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
