import type { Metadata } from "next";
import InstantCashLoanClient from "./InstantCashLoanClient";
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

const PAGE_TITLE = "Instant Cash & Micro Loans Up to ₹1.5 Lakhs in 10 Mins";
const PAGE_DESC =
  "Get matched with RBI-registered instant cash NBFCs for emergency loans up to ₹1.5 Lakhs with transparent APRs and fast UPI/IMPS bank transfers.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/loan-categories/instant",
  keywords: [
    "instant cash loan India",
    "10 minute emergency loan RBI NBFC",
    "safe instant personal micro loan",
    "UPI IMPS quick loan",
  ],
  image: {
    url: "/images/loan-instant.jpg",
    width: 1200,
    height: 800,
    alt: "Instant digital micro-loans up to ₹1.5 Lakhs with 10-minute transfer via RBI-registered NBFCs",
  },
});

export default function InstantCashLoanPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "WebPage",
      path: "/loan-categories/instant",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildServiceSchema({
      path: "/loan-categories/instant",
      name: "Instant Cash & Micro-Loan Discovery",
      description:
        "Match emergency borrowing needs up to ₹1.5 Lakhs with RBI-registered digital NBFCs in compliance with RBI digital lending norms.",
      serviceType: "Instant Micro-Loan Matching",
    }),
    buildFaqSchema(LOAN_CATEGORY_FAQS.instant),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Loan Categories", path: "/loan-categories" },
      { name: "Instant Cash Loans", path: "/loan-categories/instant" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <InstantCashLoanClient />
    </>
  );
}
