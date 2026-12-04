"use client";

import PageWrapper from "../components/PageWrapper";
import SubpageHeader from "../components/SubpageHeader";
import { HelpCircle, ChevronDown, MessageSquare } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal, AnimatedCtaBanner } from "../components/MotionPrimitives";

const FAQ_BADGE_COLORS = [
  "bg-emerald-50/70 border-emerald-200/75 text-emerald-700",
  "bg-sky-50/70 border-sky-200/75 text-sky-700",
  "bg-teal-50/70 border-teal-200/75 text-teal-700",
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "What is MYST and how is it different from a loan broker or DSA?",
      a: "MYST is an automated, algorithmic loan discovery platform. Unlike traditional loan agents (DSAs) who manually push your phone number to multiple lenders and flood you with unsolicited calls, MYST runs a confidential, soft algorithmic check across 38+ RBI-registered Scheduled Commercial Banks and NBFCs. We give you direct, verified bank sanction links without sharing your personal number with telemarketers.",
    },
    {
      q: "Why is there a flat ₹99 technology assessment fee?",
      a: "We charge a transparent flat ₹99 fee so that our platform remains 100% free from broker commissions and sponsored bias. Traditional brokers take a hidden 2% to 5% cut on your loan disbursal, whereas MYST charges only ₹99 for our algorithmic risk assessment, soft bureau evaluation, and direct bank API matching.",
    },
    {
      q: "Is the ₹99 assessment fee refundable if no bank approves my loan?",
      a: "Yes! We offer a 100% Money-Back Guarantee. If our matching engine determines that zero (0) RBI-registered lending institutions match your credit and income profile, your ₹99 fee is automatically refunded to your original payment source within 7 working days.",
    },
    {
      q: "Will checking my loan eligibility on MYST impact my CIBIL credit score?",
      a: "No! Searching and discovering eligible lenders on MYST triggers only a soft eligibility check. It does NOT generate a hard inquiry on your CIBIL or Experian credit report, meaning your credit score remains 100% protected.",
    },
    {
      q: "Which banks and NBFCs are registered on MYST?",
      a: "We work exclusively with RBI-regulated Scheduled Commercial Banks (such as HDFC Bank, ICICI Bank, State Bank of India, Axis Bank, Kotak Mahindra Bank) and leading regulated NBFCs (including Tata Capital, Bajaj Finserv, Aditya Birla Capital, and L&T Finance). We strictly do not partner with unregulated loan apps.",
    },
    {
      q: "How fast can I receive loan funds after applying?",
      a: "For instant cash micro-loans, disbursal occurs within 10 to 30 minutes via automated UPI/IMPS. For salaried personal loans and MSME business loans, disbursal typically takes between 2 to 24 hours following digital Aadhaar e-KYC and e-NACH setup.",
    },
  ];

  return (
    <PageWrapper>
      <SubpageHeader
        title="Frequently Asked Questions"
        subtitle="Clear answers about our loan matching algorithm, ₹99 assessment fee, and bank partners."
        tag="HELP & KNOWLEDGE BASE"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQs" },
        ]}
      />

      <section className="py-16 lg:py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <ScrollReveal className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const badgeStyle = isOpen
                ? "bg-slate-900 border-slate-900 text-white shadow-2xs"
                : FAQ_BADGE_COLORS[idx % FAQ_BADGE_COLORS.length];
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border overflow-hidden transition-all bg-white shadow-xs hover:shadow-md ${
                    isOpen ? "border-slate-300 shadow-md" : "border-gray-200/90"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-gray-50/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className={`w-8 h-8 rounded-xl border font-mono text-xs font-black flex items-center justify-center flex-shrink-0 transition-colors ${badgeStyle}`}>
                        0{idx + 1}
                      </span>
                      <span className="text-base sm:text-lg font-bold text-gray-900">
                        {faq.q}
                      </span>
                    </div>
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                        isOpen ? "bg-slate-900 text-white rotate-180" : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <ChevronDown size={16} />
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-6 text-sm text-gray-700 font-medium leading-relaxed border-t border-gray-100 pt-4 bg-[#f8fbf9]/60">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </ScrollReveal>

          {/* Animated Support CTA */}
          <AnimatedCtaBanner
            eyebrow="24/7 Advisor Desk • Instant Help"
            title="Still have questions about your loan eligibility?"
            description="Our dedicated financial advisors are available to assist you via helpline phone (+91 9467101648), email (contact@mystmoney.in), or WhatsApp support."
            buttonLabel="Contact Support Desk"
            href="/contact"
            icon={<MessageSquare size={24} />}
            variant="light"
            accent="emerald"
          />

        </div>
      </section>
    </PageWrapper>
  );
}
