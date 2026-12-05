"use client";

import PageWrapper from "../components/PageWrapper";
import SubpageHeader from "../components/SubpageHeader";
import ContactSection from "../components/ContactSection";

export default function ContactClient() {
  return (
    <PageWrapper>
      <SubpageHeader
        title="Contact Us"
        subtitle="Have questions regarding lender matching, assessment fees, or CIBIL verification? Our financial specialists respond within 15 minutes."
        tag="24/7 DEDICATED BORROWER SUPPORT"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />

      <ContactSection showMap={true} />
    </PageWrapper>
  );
}

