import type { Metadata } from "next";
import BusinessLoanClient from "./BusinessLoanClient";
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

const PAGE_TITLE = "Self-Employed & MSME Business Loans Up to ₹1.5 Cr";
const PAGE_DESC =
  "Discover unsecured collateral-free MSME and business loans up to ₹1.5 Crores evaluated on GST turnover and bank cash flows across RBI-registered lenders.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/loan-categories/business",
  keywords: [
    "MSME business loan India",
    "unsecured business loan up to 1.5 crore",
    "self employed working capital loan",
    "GST based business loan lenders",
  ],
  image: {
    url: "/images/loan-business.jpg",
    width: 1200,
    height: 828,
    alt: "Collateral-free MSME and self-employed business loans up to ₹1.5 Crores in India",
  },
});

export default function BusinessLoanPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "WebPage",
      path: "/loan-categories/business",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildServiceSchema({
      path: "/loan-categories/business",
      name: "Self-Employed & MSME Business Loan Discovery",
      description:
        "Match proprietorships, partnerships, and private limited enterprises with RBI-registered MSME business lenders.",
      serviceType: "MSME & Business Loan Matching",
    }),
    buildFaqSchema(LOAN_CATEGORY_FAQS.business),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Loan Categories", path: "/loan-categories" },
      { name: "Self-Employed & MSME", path: "/loan-categories/business" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <BusinessLoanClient />
    </>
  );
}
