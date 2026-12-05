import type { Metadata } from "next";
import TermsClient from "../terms/TermsClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions – Lending Discovery Platform Agreement",
  description:
    "Terms governing MYST Technologies Private Limited's lender discovery platform, ₹99 assessment fee, and applicant declarations.",
  path: "/terms-and-conditions",
  canonicalPath: "/terms",
  noIndex: true,
});

export default function TermsAndConditionsPage() {
  return <TermsClient />;
}
