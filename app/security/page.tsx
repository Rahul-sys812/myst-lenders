import type { Metadata } from "next";
import SecurityClient from "./SecurityClient";
import { JsonLd } from "../components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildGraph,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";

const PAGE_TITLE = "Security, 256-Bit TLS Encryption & RBI Data Residency";
const PAGE_DESC =
  "Learn how MYST Money secures borrower data with 256-bit TLS 1.3, AES-256 encryption, MeitY India data residency, and PCI-DSS Level 1 Razorpay checkout.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/security",
  keywords: [
    "MYST Money security",
    "256 bit TLS encryption fintech India",
    "RBI data residency compliance",
    "DPDPA 2023 borrower data safety",
  ],
  image: {
    url: "/images/service-shield.jpg",
    width: 1200,
    height: 800,
    alt: "MYST Money 256-bit bank-grade TLS encryption and RBI data protection",
  },
});

export default function SecurityPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "WebPage",
      path: "/security",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Security & Encryption", path: "/security" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <SecurityClient />
    </>
  );
}
