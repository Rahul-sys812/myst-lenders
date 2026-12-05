import type { Metadata } from "next";
import HomeClient from "./components/HomeClient";
import { JsonLd } from "./components/JsonLd";
import { HOME_FAQS } from "./data/faqs";
import {
  buildFaqSchema,
  buildGraph,
  buildPageMetadata,
  buildServiceSchema,
  buildWebPageSchema,
} from "@/lib/seo";

const PAGE_TITLE = "MYST Money – Compare 38+ RBI-Registered Loan Lenders in India";
const PAGE_DESC =
  "Compare 38+ RBI-registered banks & NBFCs via soft CIBIL checks. Unlock direct bank loan applications for personal, MSME & instant loans for ₹99.";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/",
    keywords: [
      "MYST Money",
      "RBI registered loan lenders India",
      "personal loan eligibility check",
      "compare banks and NBFCs",
      "soft CIBIL check loan matching",
      "MSME business loan discovery",
    ],
    image: {
      url: "/images/banner-1.jpg",
      width: 1376,
      height: 768,
      alt: "MYST Money algorithmic loan discovery across 38+ RBI-registered banks and NBFCs",
    },
  }),
  title: {
    absolute: PAGE_TITLE,
  },
};

export default function HomePage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "WebPage",
      path: "/",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildServiceSchema({
      path: "/",
      name: "MYST Algorithmic Lender Discovery Assessment",
      description:
        "Digital loan matching and soft eligibility profiling across 38+ RBI-registered Scheduled Commercial Banks and NBFCs with direct bank portal links.",
      serviceType: "Digital Lending Service Provider (LSP) & Loan Discovery",
      feeInr: "99",
    }),
    buildFaqSchema(HOME_FAQS),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <HomeClient />
    </>
  );
}
