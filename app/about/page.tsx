import type { Metadata } from "next";
import AboutClient from "./AboutClient";
import { JsonLd } from "../components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildGraph,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";

const PAGE_TITLE = "About Us – Algorithmic Credit Discovery Platform";
const PAGE_DESC =
  "Learn how MYST Technologies replaces loan brokers and DSA kickbacks with neutral algorithmic matching across 38+ RBI-registered banks and NBFCs.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/about",
  keywords: [
    "about MYST Money",
    "MYST Technologies Private Limited",
    "Lending Service Provider India",
    "RBI compliant loan discovery",
    "algorithmic credit matching",
  ],
  image: {
    url: "/images/about-mission-vision.jpg",
    width: 1200,
    height: 675,
    alt: "MYST Money mission, vision, and algorithmic RBI lender discovery architecture",
  },
});

export default function AboutPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "AboutPage",
      path: "/about",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <AboutClient />
    </>
  );
}
