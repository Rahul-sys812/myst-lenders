import type { Metadata } from "next";
import WhyMystClient from "./WhyMystClient";
import { JsonLd } from "../components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildGraph,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";

const PAGE_TITLE = "Why Choose MYST – Zero Spam & Unbiased Loan Matching";
const PAGE_DESC =
  "Compare MYST Money against traditional DSA loan brokers and instant loan apps: zero hard CIBIL inquiries, 256-bit data security, and flat ₹99 fee.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/why-myst",
  keywords: [
    "why choose MYST Money",
    "loan discovery vs DSA broker",
    "zero spam loan comparison India",
    "soft CIBIL check loan platform",
  ],
  image: {
    url: "/images/service-shield.jpg",
    width: 1200,
    height: 800,
    alt: "Why Indian borrowers choose MYST Money over traditional loan brokers",
  },
});

export default function WhyMystPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "WebPage",
      path: "/why-myst",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Why MYST", path: "/why-myst" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <WhyMystClient />
    </>
  );
}
