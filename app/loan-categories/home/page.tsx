import type { Metadata } from "next";
import HomeLoanClient from "./HomeLoanClient";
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

const PAGE_TITLE = "Home Loans & Balance Transfer from 8.35% p.a. India";
const PAGE_DESC =
  "Compare housing loans up to ₹5 Crores and home loan balance transfers starting from 8.35% p.a. with 30-year tenures across SBI, HDFC, ICICI & Kotak.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/loan-categories/home",
  keywords: [
    "home loan India lowest interest rate",
    "home loan balance transfer offers",
    "housing finance RBI registered banks",
    "80C 24b home loan tax benefits",
  ],
  image: {
    url: "/images/loan-home.jpg",
    width: 1200,
    height: 800,
    alt: "Residential home loan and balance transfer financing from 8.35% p.a. in India",
  },
});

export default function HomeLoanPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "WebPage",
      path: "/loan-categories/home",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildServiceSchema({
      path: "/loan-categories/home",
      name: "Home Loan & Balance Transfer Discovery",
      description:
        "Compare housing loans and home loan balance transfer offers up to ₹5 Crores across major Indian banks and housing finance companies.",
      serviceType: "Home Loan Matching",
    }),
    buildFaqSchema(LOAN_CATEGORY_FAQS.home),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Loan Categories", path: "/loan-categories" },
      { name: "Home Loans", path: "/loan-categories/home" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <HomeLoanClient />
    </>
  );
}
