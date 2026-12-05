import type { Metadata } from "next";
import PersonalLoanClient from "./PersonalLoanClient";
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

const PAGE_TITLE = "Personal & Multi-Utility Loans Up to ₹25 Lakhs India";
const PAGE_DESC =
  "Compare unsecured all-purpose personal loans up to ₹25 Lakhs from 10.99% p.a. across 38+ RBI-registered banks & NBFCs for weddings, travel, or debt consolidation.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/loan-categories/personal",
  keywords: [
    "personal loan up to 25 lakhs",
    "debt consolidation personal loan India",
    "wedding and travel personal loan",
    "compare RBI registered personal loans",
  ],
  image: {
    url: "/images/loan-personal.jpg",
    width: 1200,
    height: 800,
    alt: "Personal and multi-utility loans up to ₹25 Lakhs with zero end-use restrictions on MYST Money",
  },
});

export default function PersonalLoanPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "WebPage",
      path: "/loan-categories/personal",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildServiceSchema({
      path: "/loan-categories/personal",
      name: "Personal & Multi-Utility Loan Discovery",
      description:
        "Match multi-purpose personal loan requirements up to ₹25 Lakhs across RBI-regulated banks and NBFCs.",
      serviceType: "Personal Loan Matching",
    }),
    buildFaqSchema(LOAN_CATEGORY_FAQS.personal),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Loan Categories", path: "/loan-categories" },
      { name: "Personal Loans", path: "/loan-categories/personal" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <PersonalLoanClient />
    </>
  );
}
