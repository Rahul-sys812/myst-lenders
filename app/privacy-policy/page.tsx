import type { Metadata } from "next";
import PrivacyPolicyClient from "./PrivacyPolicyClient";
import { JsonLd } from "../components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildGraph,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";

const PAGE_TITLE = "Privacy Policy – DPDPA 2023 & RBI Data Protection";
const PAGE_DESC =
  "Read MYST Technologies' Privacy Policy detailing DPDPA 2023 compliance, encrypted credit profiling, zero telemarketing pledge, and data erasure rights.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/privacy-policy",
  keywords: [
    "MYST Money privacy policy",
    "DPDPA 2023 loan data protection",
    "RBI digital lending privacy",
  ],
  image: {
    url: "/images/subpage.jpg",
    width: 1200,
    height: 800,
    alt: "MYST Money Privacy Policy under RBI Digital Lending Guidelines and DPDPA 2023",
  },
});

export default function PrivacyPolicyPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "WebPage",
      path: "/privacy-policy",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Privacy Policy", path: "/privacy-policy" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <PrivacyPolicyClient />
    </>
  );
}
