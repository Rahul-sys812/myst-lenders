import type { Metadata } from "next";
import EducationLoanClient from "./EducationLoanClient";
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

const PAGE_TITLE = "Education Loans up to ₹1.5 Cr for India & Abroad Studies";
const PAGE_DESC =
  "Compare student education loans starting from 9.25% p.a. with CGFSEL collateral-free options up to ₹7.5 Lakhs, Section 80E tax deductions, and course moratorium.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/loan-categories/education",
  keywords: [
    "education loan India abroad studies",
    "student loan Section 80E tax benefit",
    "CGFSEL collateral free education loan",
    "study abroad bank loan India",
  ],
  image: {
    url: "/images/loan-education.jpg",
    width: 1200,
    height: 1800,
    alt: "Education loan financing up to ₹1.5 Crores for domestic and overseas higher studies",
  },
});

export default function EducationLoanPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "WebPage",
      path: "/loan-categories/education",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildServiceSchema({
      path: "/loan-categories/education",
      name: "Student Education Loan Discovery",
      description:
        "Match Indian and overseas student education financing needs up to ₹1.5 Crores with RBI-regulated banks.",
      serviceType: "Education Loan Matching",
    }),
    buildFaqSchema(LOAN_CATEGORY_FAQS.education),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Loan Categories", path: "/loan-categories" },
      { name: "Education Loans", path: "/loan-categories/education" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <EducationLoanClient />
    </>
  );
}
