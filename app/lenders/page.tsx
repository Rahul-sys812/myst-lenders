import type { Metadata } from "next";
import LendersClient from "./LendersClient";
import { JsonLd } from "../components/JsonLd";
import { LENDERS_PAGE_FAQS } from "../data/faqs";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildGraph,
  buildPageMetadata,
  buildServiceSchema,
  buildWebPageSchema,
} from "@/lib/seo";

const PAGE_TITLE = "38+ RBI-Registered Banks & NBFC Lenders Directory";
const PAGE_DESC =
  "Browse 38+ RBI-registered Scheduled Commercial Banks & NBFCs on MYST Money for salaried, self-employed MSME, and instant personal loans in India.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/lenders",
  keywords: [
    "RBI registered banks and NBFCs list",
    "HDFC ICICI SBI Kotak personal loan partners",
    "MYST Money lenders directory",
    "verified instant loan NBFCs India",
  ],
  image: {
    url: "/images/banner-2.jpg",
    width: 1376,
    height: 768,
    alt: "Directory of 38+ RBI-registered banks and NBFC lenders on MYST Money",
  },
});

export default function LendersPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "CollectionPage",
      path: "/lenders",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildServiceSchema({
      path: "/lenders",
      name: "MYST RBI-Registered Lender Directory & Rate Matching",
      description:
        "Filter and match with RBI-regulated Scheduled Commercial Banks and NBFCs across salaried, self-employed, and instant loan segments.",
      serviceType: "Lender Discovery Directory",
      feeInr: "99",
    }),
    buildFaqSchema(LENDERS_PAGE_FAQS),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Lenders", path: "/lenders" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <LendersClient />
    </>
  );
}
