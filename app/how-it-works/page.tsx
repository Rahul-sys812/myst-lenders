import type { Metadata } from "next";
import HowItWorksClient from "./HowItWorksClient";
import { JsonLd } from "../components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildGraph,
  buildPageMetadata,
  buildWebPageSchema,
  toAbsoluteUrl,
} from "@/lib/seo";

const PAGE_TITLE = "How It Works – 4-Step RBI Loan Matching Process";
const PAGE_DESC =
  "See how MYST Money matches your profile with 38+ RBI-registered banks in 4 paperless steps—OTP verification, risk profiling, flat ₹99 fee & direct links.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/how-it-works",
  keywords: [
    "how MYST Money works",
    "online loan eligibility process India",
    "soft credit check workflow",
    "RBI bank matching steps",
  ],
  image: {
    url: "/images/service-ai.jpg",
    width: 1200,
    height: 675,
    alt: "Four-step digital loan eligibility and RBI lender matching process on MYST Money",
  },
});

export default function HowItWorksPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "WebPage",
      path: "/how-it-works",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    {
      "@type": "HowTo",
      name: "How to Find Pre-Qualified RBI-Registered Loan Lenders on MYST Money",
      description:
        "Complete your profile assessment in four digital steps to unlock matching RBI-registered Scheduled Commercial Banks and NBFCs.",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Mobile Verification",
          text: "Enter your phone or email details and verify with a secure 6-digit OTP to create an encrypted session.",
          url: toAbsoluteUrl("/how-it-works"),
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Risk Profiling",
          text: "Share employment type, net monthly income, and pin code so MYST evaluates your debt-to-income ratio and credit profile.",
          url: toAbsoluteUrl("/how-it-works"),
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "₹99 Tech Fee",
          text: "Pay the one-time ₹99 technology assessment fee via UPI, Cards, or NetBanking without hidden brokerage commissions.",
          url: toAbsoluteUrl("/how-it-works"),
        },
        {
          "@type": "HowToStep",
          position: 4,
          name: "Direct Application",
          text: "Access your personalized dashboard of matched RBI-registered banks and NBFCs and apply through official lender portals.",
          url: toAbsoluteUrl("/lenders"),
        },
      ],
    },
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "How It Works", path: "/how-it-works" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <HowItWorksClient />
    </>
  );
}
