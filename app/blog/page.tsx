"use client";

import PageWrapper from "../components/PageWrapper";
import SubpageHeader from "../components/SubpageHeader";
import BlogSection from "../components/BlogSection";

export default function BlogPage() {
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

      {/* Main Blog Section */}
      <BlogSection />
    </PageWrapper>
  );
}
