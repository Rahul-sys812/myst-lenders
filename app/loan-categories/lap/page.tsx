import type { Metadata } from "next";
import LapClient from "./LapClient";
import { JsonLd } from "../../components/JsonLd";
import { LOAN_CATEGORY_FAQS } from "../../data/faqs";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildGraph,
  buildPageMetadata,
  buildServiceSchema,
  buildWebPageSchema,
} from "@/lib/seo";

const PAGE_TITLE = "Loan Against Property (LAP) Up to ₹10 Cr @ 9.00% p.a.";
const PAGE_DESC =
  "Unlock up to 70% property value via Loan Against Property starting at 9.00% p.a. with 15-year tenure across RBI-registered banks & NBFCs while retaining ownership.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/loan-categories/lap",
  keywords: [
    "loan against property India",
    "LAP mortgage interest rate 9 percent",
    "commercial property mortgage loan",
    "loan against residential property",
  ],
  image: {
    url: "/images/loan-lap.jpg",
    width: 1200,
    height: 675,
    alt: "Loan Against Property financing up to ₹10 Crores against residential and commercial real estate",
  },
});

export default function LapPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "WebPage",
      path: "/loan-categories/lap",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildServiceSchema({
      path: "/loan-categories/lap",
      name: "Loan Against Property (LAP) Discovery",
      description:
        "Match residential, commercial, and industrial property mortgage needs up to ₹10 Crores across RBI-registered lenders.",
      serviceType: "Loan Against Property Matching",
    }),
    buildFaqSchema(LOAN_CATEGORY_FAQS.lap),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Loan Categories", path: "/loan-categories" },
      { name: "Loan Against Property", path: "/loan-categories/lap" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <LapClient />
    </>
  );
}
