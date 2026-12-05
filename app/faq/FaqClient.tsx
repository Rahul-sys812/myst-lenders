"use client";

import PageWrapper from "../components/PageWrapper";
import SubpageHeader from "../components/SubpageHeader";
import { ChevronDown, MessageSquare } from "lucide-react";
import { useState } from "react";
import { ScrollReveal, AnimatedCtaBanner } from "../components/MotionPrimitives";
import { FAQ_PAGE_ITEMS } from "../data/faqs";

const FAQ_BADGE_COLORS = [
  "bg-emerald-50/70 border-emerald-200/75 text-emerald-700",
  "bg-sky-50/70 border-sky-200/75 text-sky-700",
  "bg-teal-50/70 border-teal-200/75 text-teal-700",
];

export default function FaqClient() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
          <h2 className="sr-only">Common Questions About MYST Money</h2>

          <ScrollReveal className="space-y-4">
            {FAQ_PAGE_ITEMS.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const badgeStyle = isOpen
                ? "bg-slate-900 border-slate-900 text-white shadow-2xs"
                : FAQ_BADGE_COLORS[idx % FAQ_BADGE_COLORS.length];
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl border overflow-hidden transition-all bg-white shadow-xs hover:shadow-md ${
                    isOpen ? "border-slate-300 shadow-md" : "border-gray-200/90"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-gray-50/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`w-8 h-8 rounded-xl border font-mono text-xs font-black flex items-center justify-center flex-shrink-0 transition-colors ${badgeStyle}`}
                      >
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
                  <div
                    className={`px-5 sm:px-6 pb-6 text-sm text-gray-700 font-medium leading-relaxed border-t border-gray-100 pt-4 bg-[#f8fbf9]/60 ${
                      isOpen ? "block" : "hidden"
                    }`}
                  >
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </ScrollReveal>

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
