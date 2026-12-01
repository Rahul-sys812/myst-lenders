"use client";

import PageWrapper from "../components/PageWrapper";
import SubpageHeader from "../components/SubpageHeader";
import ContactSection from "../components/ContactSection";

export default function ContactPage() {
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

      {/* Main Contact Section with Inquiry Form, Registered Addresses & Full-Width Google Map */}
      <ContactSection showMap={true} />
    </PageWrapper>
  );
}
