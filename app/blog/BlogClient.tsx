"use client";

import Link from "next/link";
import PageWrapper from "../components/PageWrapper";
import SubpageHeader from "../components/SubpageHeader";
import BlogSection from "../components/BlogSection";

export default function BlogClient() {
  return (
    <PageWrapper>
      <SubpageHeader
        title="Financial Insights & Guides"
        subtitle="Expert borrowing guides, credit score optimization strategies, and RBI regulatory updates curated by banking veterans."
        tag="CREDIT INTELLIGENCE JOURNAL"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog & Insights" },
        ]}
      />

      <BlogSection />

      <section className="pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-extrabold text-slate-950">
                Ready to Put These Credit Strategies Into Action?
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Compare 38+ RBI-registered lenders with zero hard CIBIL impact or calculate your monthly EMI first.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
              <Link
                href="/lenders"
                className="px-4 py-2.5 rounded-xl bg-[#1a7a3c] text-white hover:bg-[#156330] transition-colors"
              >
                Explore 38+ Lenders
              </Link>
              <Link
                href="/#emi-calculator"
                className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 hover:border-emerald-300 transition-colors"
              >
                Open EMI Calculator
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
