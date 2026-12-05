import type { Metadata } from "next";
import TermsClient from "./TermsClient";
import { JsonLd } from "../components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildGraph,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";

const PAGE_TITLE = "Terms & Conditions – Lending Discovery Platform Agreement";
const PAGE_DESC =
  "Terms governing MYST Technologies Private Limited's RBI-compliant lender discovery platform, ₹99 assessment fee, and applicant declarations.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/terms",
  keywords: [
    "MYST Money terms and conditions",
    "MYST Technologies user agreement",
    "lending service provider terms India",
  ],
  image: {
    url: "/images/subpage.jpg",
    width: 1200,
    height: 800,
    alt: "MYST Money Terms and Conditions governing loan discovery services",
  },
});

export default function TermsPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "WebPage",
      path: "/terms",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Terms & Conditions", path: "/terms" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <TermsClient />
    </>
  );
}
