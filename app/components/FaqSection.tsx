"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { SectionHeading, ScrollReveal } from "./MotionPrimitives";

const FAQ_BADGE_COLORS = [
  "bg-emerald-50/70 border-emerald-200/75 text-emerald-700",
  "bg-sky-50/70 border-sky-200/75 text-sky-700",
  "bg-teal-50/70 border-teal-200/75 text-teal-700",
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "What is MYST and how does it work?",
      a: "MYST is India's premier digital lender discovery platform. We analyze your employment type, income profile, and credit requirements to match you with 38+ RBI-registered scheduled banks and certified NBFCs, saving you from high interest rates, multiple credit rejections, and spam calls.",
    },
    {
      q: "Why is there a ₹99 assessment fee?",
      a: "The nominal ₹99 assessment fee covers automated real-time algorithmic matching against our live lender underwriting rules. Unlike loan agents who charge hefty 2-5% commission cuts or push high-cost loans, MYST provides 100% unbiased direct application links without hidden middleman fees.",
    },
    {
      q: "Are all lenders on MYST registered with the RBI?",
      a: "Yes, 100% of the lenders listed on MYST are either RBI-licensed Scheduled Commercial Banks (like HDFC, ICICI, SBI, Kotak) or certified Non-Banking Financial Companies (NBFCs like Bajaj Finserv, Tata Capital, Piramal). We strictly do not partner with unregulated loan apps.",
    },
    {
      q: "Does searching on MYST negatively impact my CIBIL score?",
      a: "No! Exploring and comparing loan offers on MYST does not trigger a hard credit bureau pull. Your credit score remains 100% safe and unaffected during the discovery and assessment phase.",
    },
    {
      q: "How fast can I receive funds once I apply?",
      a: "Depending on the matched lender, instant cash loans (like Navi, MoneyView, KreditBee) can disburse funds within 10 to 30 minutes directly into your bank account. Bank personal loans (like HDFC, Axis, ICICI) typically disburse in 2 to 24 hours.",
    },
    {
      q: "Can self-employed individuals and freelancers apply?",
      a: "Absolutely! We feature specialized lending partners that cater specifically to proprietors, MSME entrepreneurs, consultants, and gig economy freelancers with flexible income documentation.",
    },
  ];

  return (
    <section id="faq" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upgraded Animated Dual-Tone Section Header */}
        <SectionHeading
          eyebrow="Got Questions?"
          eyebrowIcon={<HelpCircle size={14} />}
          accent="emerald"
          titlePrefix="Frequently Asked "
          titleHighlight="Questions"
          subtitle="Everything you need to know about loan discovery and our assessment process."
          className="mb-14"
        />

        {/* Animated Accordion with Minimal Monochrome Badges */}
        <ScrollReveal className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const badgeStyle = isOpen
              ? "bg-emerald-600 border-emerald-600 text-white shadow-2xs"
              : FAQ_BADGE_COLORS[index % FAQ_BADGE_COLORS.length];
            const numLabel = `0${index + 1}`;
            return (
              <div
                key={index}
                className={`border rounded-2xl overflow-hidden transition-all bg-white shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-md ${
                  isOpen ? "border-emerald-200/90 shadow-md" : "border-slate-200/90"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-5 sm:px-6 py-4.5 text-left flex items-center justify-between gap-4 font-bold text-slate-950 hover:text-emerald-700 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-xl border font-mono text-xs font-black flex items-center justify-center flex-shrink-0 transition-colors ${badgeStyle}`}
                    >
                      {numLabel}
                    </span>
                    <span className="text-sm sm:text-base">{faq.q}</span>
                  </div>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? "bg-emerald-50 border border-emerald-200 text-emerald-700 rotate-180"
                        : "bg-slate-100 text-slate-500"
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
                      <div className="px-6 pb-5 pt-2 text-sm text-slate-800 font-medium leading-relaxed border-t border-gray-100 bg-slate-50/40">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </ScrollReveal>

      </div>
    </section>
  );
}
