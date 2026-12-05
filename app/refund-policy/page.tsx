import type { Metadata } from "next";
import RefundPolicyClient from "./RefundPolicyClient";
import { JsonLd } from "../components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildGraph,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";

const PAGE_TITLE = "Refund & Cancellation Policy – ₹99 Assessment Fee Guarantee";
const PAGE_DESC =
  "Review MYST Money's 100% Money-Back Guarantee and refund timelines for the ₹99 technology assessment fee via Razorpay across UPI, cards, and NetBanking.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/refund-policy",
  keywords: [
    "MYST Money refund policy",
    "₹99 assessment fee refund",
    "zero match refund guarantee",
  ],
  image: {
    url: "/images/subpage.jpg",
    width: 1200,
    height: 800,
    alt: "MYST Money ₹99 Assessment Fee Refund and Cancellation Policy",
  },
});

export default function RefundPolicyPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "WebPage",
      path: "/refund-policy",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Refund Policy", path: "/refund-policy" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <RefundPolicyClient />
    </>
  );
}
