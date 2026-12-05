import type { Metadata } from "next";
import FaqClient from "./FaqClient";
import { JsonLd } from "../components/JsonLd";
import { FAQ_PAGE_ITEMS } from "../data/faqs";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildGraph,
  buildPageMetadata,
} from "@/lib/seo";

const PAGE_TITLE = "Frequently Asked Questions – CIBIL, ₹99 Fee & RBI Lenders";
const PAGE_DESC =
  "Get answers to common questions on MYST Money's soft CIBIL check, refundable ₹99 assessment fee, RBI-registered bank partners, and loan disbursal timelines.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/faq",
  keywords: [
    "MYST Money FAQ",
    "₹99 assessment fee refund",
    "soft credit check CIBIL score",
    "RBI registered banks and NBFCs",
  ],
  image: {
    url: "/images/service-credit.jpg",
    width: 1200,
    height: 900,
    alt: "Frequently asked questions about MYST Money loan matching and CIBIL impact",
  },
});

export default function FaqPage() {
  const schema = buildGraph([
    {
      ...buildFaqSchema(FAQ_PAGE_ITEMS),
      "@id": "https://mystmoney.in/faq#webpage",
      url: "https://mystmoney.in/faq",
      name: PAGE_TITLE,
      description: PAGE_DESC,
      isPartOf: { "@id": "https://mystmoney.in/#website" },
      inLanguage: "en-IN",
    },
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "FAQs", path: "/faq" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <FaqClient />
    </>
  );
}
