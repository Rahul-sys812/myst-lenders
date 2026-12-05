import type { Metadata } from "next";
import GoldLoanClient from "./GoldLoanClient";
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

const PAGE_TITLE = "Gold Loans from 0.79% p.m. – Zero Income Proof Needed";
const PAGE_DESC =
  "Get instant cash up to 75% LTV against 18k-24k gold jewelry with RBI-regulated banks & gold loan NBFCs, insured bank vault storage, and under 30-min disbursal.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/loan-categories/gold",
  keywords: [
    "gold loan interest rate India",
    "instant gold loan without CIBIL",
    "gold loan 75 percent LTV",
    "RBI registered gold loan NBFCs",
  ],
  image: {
    url: "/images/loan-gold.jpg",
    width: 1024,
    height: 683,
    alt: "Secured gold loan against 18k to 24k ornaments with insured vault custody",
  },
});

export default function GoldLoanPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "WebPage",
      path: "/loan-categories/gold",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildServiceSchema({
      path: "/loan-categories/gold",
      name: "Gold Loan Lender Discovery",
      description:
        "Match gold jewelry financing requirements up to 75% LTV with RBI-regulated banks and gold loan NBFCs.",
      serviceType: "Gold Loan Matching",
    }),
    buildFaqSchema(LOAN_CATEGORY_FAQS.gold),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Loan Categories", path: "/loan-categories" },
      { name: "Gold Loans", path: "/loan-categories/gold" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <GoldLoanClient />
    </>
  );
}
