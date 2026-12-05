"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, HelpCircle, ArrowRight, Calculator, Landmark, Layers } from "lucide-react";
import type { FaqItem } from "@/app/data/faqs";
import { getRelatedLoanCategories } from "@/app/data/loanCategories";

interface CategoryFaqAndLinksProps {
  categoryId: string;
  categoryTitle: string;
  faqs: FaqItem[];
}

export default function CategoryFaqAndLinks({
  categoryId,
  categoryTitle,
  faqs,
}: CategoryFaqAndLinksProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const related = getRelatedLoanCategories(categoryId, 4);

  return (
    <div className="space-y-12 pt-10 border-t border-gray-100">
      {/* Category-Specific FAQs (Answers remain mounted for clean crawlability & smooth CSS toggle) */}
      {faqs.length > 0 && (
        <section aria-labelledby="category-faq-heading" className="space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-[#1a7a3c] flex items-center justify-center">
              <HelpCircle size={18} />
            </div>
            <div>
              <h2 id="category-faq-heading" className="text-xl sm:text-2xl font-black text-slate-950">
                Frequently Asked Questions about {categoryTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Key borrower answers on eligibility, soft CIBIL checks, and RBI-regulated bank matching.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl border bg-white transition-all overflow-hidden ${
                    isOpen ? "border-emerald-200 shadow-sm" : "border-slate-200"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-slate-900 hover:text-[#1a7a3c] transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base">{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={`flex-shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#1a7a3c]" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`px-5 pb-4 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-gray-100 pt-3 bg-slate-50/50 ${
                      isOpen ? "block" : "hidden"
                    }`}
                  >
                    {faq.a}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Related Loan Categories & Discovery Tools Internal Links */}
      <section aria-labelledby="related-loans-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 id="related-loans-heading" className="text-lg sm:text-xl font-black text-slate-950">
            Explore Related Loan Categories &amp; Tools
          </h2>
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
            <Link
              href="/lenders"
              className="inline-flex items-center gap-1.5 text-[#1a7a3c] hover:underline"
            >
              <Landmark size={14} />
              <span>38+ RBI Lenders Directory</span>
            </Link>
            <span className="text-slate-300">•</span>
            <Link
              href="/#emi-calculator"
              className="inline-flex items-center gap-1.5 text-[#1a7a3c] hover:underline"
            >
              <Calculator size={14} />
              <span>Loan EMI Calculator</span>
            </Link>
            <span className="text-slate-300">•</span>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-1.5 text-[#1a7a3c] hover:underline"
            >
              <Layers size={14} />
              <span>How Matching Works</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {related.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="p-4 rounded-2xl bg-slate-50 hover:bg-emerald-50/70 border border-slate-200 hover:border-emerald-300 transition-all flex flex-col justify-between gap-2 group"
            >
              <div>
                <h3 className="text-sm font-extrabold text-slate-950 group-hover:text-[#1a7a3c] transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  {cat.interest} • {cat.maxAmount}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1a7a3c]">
                <span>Explore Category</span>
                <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
