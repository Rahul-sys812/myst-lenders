"use client";

import Link from "next/link";
import PageWrapper from "../components/PageWrapper";
import SubpageHeader from "../components/SubpageHeader";
import { BadgeCheck, RotateCcw, Clock, CheckCircle2 } from "lucide-react";
import { ScrollReveal, AnimatedCtaBanner } from "../components/MotionPrimitives";

export default function RefundPolicyPage() {
  return (
    <PageWrapper>
      <SubpageHeader
        title="Refund & Cancellation Policy"
        subtitle="Transparent guidelines regarding the flat ₹99 lender assessment fee and 100% money-back guarantee."
        tag="100% REFUND GUARANTEE"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Refund Policy" },
        ]}
      />

      <section className="py-16 lg:py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Animated Main Guarantee Highlight */}
          <AnimatedCtaBanner
            eyebrow="Zero-Risk 100% Money-Back Guarantee • 7-Day SLA"
            title="No Matching Lenders? Full ₹99 Refund."
            description="If our algorithmic matching engine cannot find a single RBI-registered bank or NBFC willing to evaluate your profile, your ₹99 assessment fee will be automatically refunded in full within 7 working days."
            buttonLabel="Contact Billing Support"
            href="/contact"
            icon={<BadgeCheck size={26} />}
            variant="dark"
            accent="emerald"
          />

          <ScrollReveal className="prose prose-slate max-w-none text-gray-700 space-y-8 text-sm sm:text-base leading-relaxed">
            <div>
              <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">
                Effective Date: January 1, 2025 • Policy ID: MYST-REF-2026-v2
              </p>
              <h2 className="text-2xl font-black text-gray-900 mt-3 mb-4">
                1. Context of the ₹99 Technology Assessment Fee
              </h2>
              <p>
                MYST Technologies charges a one-time flat fee of ₹99 (inclusive of 18% GST). Unlike traditional brokers who deduct 2% to 5% commission from your loan disbursal, MYST uses this nominal fee strictly to cover server infrastructure, soft credit bureau algorithm computation, and encrypted API handshakes with partner Scheduled Commercial Banks and NBFCs.
              </p>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 size={18} />
                </span>
                <span>2. Eligibility Conditions for a Full Refund</span>
              </h2>
              <p className="mb-3">
                You are automatically entitled to a 100% refund of the ₹99 assessment fee under the following scenarios:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-sm text-gray-600">
                <li><strong>Zero Lender Matches:</strong> Following completion of the profile wizard, our algorithm returns zero (0) pre-qualified lending institutions for your income and credit profile.</li>
                <li><strong>Duplicate Billing:</strong> Any accidental double deduction caused by payment gateway network timeout or banking delays will be refunded automatically.</li>
                <li><strong>System / API Failure:</strong> In the rare event that technical downtime prevents generation of your verified lender discovery report within 15 minutes of payment.</li>
              </ul>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center flex-shrink-0">
                  <Clock size={18} />
                </span>
                <span>3. Refund Processing Timeline & Method</span>
              </h2>
              <p className="mb-3">
                All approved refunds are initiated through our official payment gateway partner (Razorpay) back to the original payment source:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-mono">
                <div>
                  <span className="text-slate-600 font-bold uppercase block mb-1">UPI Payments</span>
                  <span className="font-bold text-slate-900 text-sm">Instant to 24 Hours</span>
                </div>
                <div>
                  <span className="text-slate-600 font-bold uppercase block mb-1">Debit / Credit Cards</span>
                  <span className="font-bold text-slate-900 text-sm">3 to 5 Working Days</span>
                </div>
                <div>
                  <span className="text-slate-600 font-bold uppercase block mb-1">NetBanking</span>
                  <span className="font-bold text-slate-900 text-sm">4 to 7 Working Days</span>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                <span className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center flex-shrink-0">
                  <RotateCcw size={18} />
                </span>
                <span>4. How to Request a Manual Refund</span>
              </h2>
              <p className="mb-3">
                If your refund was not triggered automatically, you can initiate a claim within 14 days of transaction by writing to our billing desk:
              </p>
              <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm font-mono space-y-1 text-gray-800">
                <p><strong>Email:</strong> refunds@mystlender.in</p>
                <p><strong>Subject Line:</strong> Refund Request - [Your 10-Digit Mobile Number]</p>
                <p><strong>Details to Include:</strong> Razorpay Payment ID (pay_xxxx), Date of Transaction, and Reason for Request.</p>
                <p><strong>Review Turnaround:</strong> Our billing audit desk verifies and responds within 24 hours.</p>
              </div>
            </div>

          </ScrollReveal>

          {/* Bottom Action */}
          <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/"
              className="text-sm font-bold text-[#1a7a3c] hover:underline"
            >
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
              <Link href="/contact" className="hover:text-emerald-700 transition-colors">
                Support Desk
              </Link>
            </div>
          </div>

        </div>
      </section>
    </PageWrapper>
  );
}
