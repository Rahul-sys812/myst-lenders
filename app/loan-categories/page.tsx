import type { Metadata } from "next";
import LoanCategoriesClient from "./LoanCategoriesClient";
import { JsonLd } from "../components/JsonLd";
import { ALL_LOAN_CATEGORIES } from "../data/loanCategories";
import {
  buildBreadcrumbSchema,
  buildGraph,
  buildPageMetadata,
  buildWebPageSchema,
  toAbsoluteUrl,
} from "@/lib/seo";

const PAGE_TITLE = "Loan Categories – Personal, MSME, Home, Gold & Education Loans";
const PAGE_DESC =
  "Compare 8 loan categories on MYST Money—salaried personal, MSME business, instant cash, home, gold, education & property loans from RBI-registered banks.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/loan-categories",
  keywords: [
    "loan categories India",
    "personal loan business loan home loan gold loan",
    "RBI registered lender comparison",
    "MYST Money loan options",
  ],
  image: {
    url: "/images/loan-salaried.jpg",
    width: 1200,
    height: 800,
    alt: "Explore eight RBI-verified loan categories across India on MYST Money",
  },
});

export default function LoanCategoriesPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "CollectionPage",
      path: "/loan-categories",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    {
      "@type": "ItemList",
      name: "MYST Money Institutional Loan Categories",
      numberOfItems: ALL_LOAN_CATEGORIES.length,
      itemListElement: ALL_LOAN_CATEGORIES.map((cat, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: cat.title,
        url: toAbsoluteUrl(cat.href),
      })),
    },
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Loan Categories", path: "/loan-categories" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <LoanCategoriesClient />
    </>
  );
}
