import type { Metadata } from "next";
import GrievanceClient from "./GrievanceClient";
import { JsonLd } from "../components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildGraph,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";

const PAGE_TITLE = "Grievance Redressal & Nodal Officer Desk";
const PAGE_DESC =
  "Reach the MYST Technologies Statutory Grievance & Nodal Officer for borrower support, ₹99 refund escalations, and RBI Ombudsman CMS details.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/grievance",
  keywords: [
    "MYST Money grievance officer",
    "RBI digital lending nodal officer",
    "borrower complaint escalation India",
  ],
  image: {
    url: "/images/subpage.jpg",
    width: 1200,
    height: 800,
    alt: "MYST Money Statutory Grievance Redressal and Nodal Officer Escalation Desk",
  },
});

export default function GrievancePage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "WebPage",
      path: "/grievance",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Grievance Redressal", path: "/grievance" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <GrievanceClient />
    </>
  );
}
