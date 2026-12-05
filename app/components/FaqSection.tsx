"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { SectionHeading, ScrollReveal } from "./MotionPrimitives";
import { HOME_FAQS } from "../data/faqs";

const FAQ_BADGE_COLORS = [
  "bg-emerald-50/70 border-emerald-200/75 text-emerald-700",
  "bg-sky-50/70 border-sky-200/75 text-sky-700",
  "bg-teal-50/70 border-teal-200/75 text-teal-700",
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Got Questions?"
          eyebrowIcon={<HelpCircle size={14} />}
          accent="emerald"
          titlePrefix="Frequently Asked "
          titleHighlight="Questions"
          subtitle="Everything you need to know about loan discovery and our assessment process."
          className="mb-14"
        />

        <ScrollReveal className="space-y-3.5">
          {HOME_FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            const badgeStyle = isOpen
              ? "bg-emerald-600 border-emerald-600 text-white shadow-2xs"
              : FAQ_BADGE_COLORS[index % FAQ_BADGE_COLORS.length];
            const numLabel = `0${index + 1}`;
            return (
              <div
                key={faq.q}
                className={`border rounded-2xl overflow-hidden transition-all bg-white shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-md ${
                  isOpen ? "border-emerald-200/90 shadow-md" : "border-slate-200/90"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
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

                <div
                  className={`px-6 pb-5 pt-2 text-sm text-slate-800 font-medium leading-relaxed border-t border-gray-100 bg-slate-50/40 ${
                    isOpen ? "block" : "hidden"
                  }`}
                >
                  {faq.a}
                </div>
              </div>
            );
          })}
        </ScrollReveal>
      </div>
    </section>
  );
}
