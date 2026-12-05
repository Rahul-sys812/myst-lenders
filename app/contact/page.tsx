import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import { JsonLd } from "../components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildContactPageEntitySchema,
  buildGraph,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";

const PAGE_TITLE = "Contact Support Desk & Sirsa Haryana Office";
const PAGE_DESC =
  "Contact MYST Money support via phone (+91 9467101648), email (contact@mystmoney.in), WhatsApp, or inquiry form. Registered office in Sirsa, Haryana.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/contact",
  keywords: [
    "contact MYST Money",
    "MYST Money helpline number",
    "MYST Money Sirsa Haryana",
    "loan support desk India",
  ],
  image: {
    url: "/images/subpage.jpg",
    width: 1200,
    height: 800,
    alt: "Contact MYST Money borrower support desk and registered office in Sirsa, Haryana",
  },
});

export default function ContactPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "ContactPage",
      path: "/contact",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildContactPageEntitySchema(),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <ContactClient />
    </>
  );
}
