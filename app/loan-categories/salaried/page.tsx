import type { Metadata } from "next";
import SalariedLoanClient from "./SalariedLoanClient";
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

const PAGE_TITLE = "Salaried Personal Loans Up to ₹40 Lakhs @ 10.49% p.a.";
const PAGE_DESC =
  "Check salaried personal loan eligibility across HDFC, ICICI, Axis, Kotak & SBI via soft CIBIL check. Preferential rates from 10.49% p.a. and quick disbursal.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/loan-categories/salaried",
  keywords: [
    "salaried personal loan India",
    "low interest salaried loan",
    "corporate personal loan eligibility",
    "personal loan up to 40 lakhs",
  ],
  image: {
    url: "/images/loan-salaried.jpg",
    width: 1200,
    height: 800,
    alt: "Salaried personal loan matching with corporate rates from 10.49% p.a. across Indian banks",
  },
});

export default function SalariedLoanPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "WebPage",
      path: "/loan-categories/salaried",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildServiceSchema({
      path: "/loan-categories/salaried",
      name: "Salaried Personal Loan Discovery",
      description:
        "Algorithmic eligibility matching for salaried corporate, MNC, and government employees with RBI-registered banks.",
      serviceType: "Salaried Personal Loan Matching",
    }),
    buildFaqSchema(LOAN_CATEGORY_FAQS.salaried),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Loan Categories", path: "/loan-categories" },
      { name: "Salaried Loans", path: "/loan-categories/salaried" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <SalariedLoanClient />
    </>
  );
}
