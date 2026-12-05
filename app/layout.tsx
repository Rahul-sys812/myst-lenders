import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "./context/AuthContext";
import { JsonLd } from "./components/JsonLd";
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_OG_IMAGE,
  toAbsoluteUrl,
  buildGlobalOrganizationAndWebsiteSchema,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MYST Money – RBI-Registered Loan & Lender Discovery Platform India",
    template: "%s | MYST Money",
  },
  description:
    "MYST Money matches your profile with 38+ RBI-registered Scheduled Commercial Banks and NBFCs for a flat ₹99 assessment fee with soft CIBIL checks and direct bank links.",
  keywords: [
    "MYST Money",
    "RBI registered lenders India",
    "loan discovery platform",
    "personal loan matching",
    "soft credit check loan eligibility",
    "compare banks and NBFCs India",
  ],
  applicationName: SITE_NAME,
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: toAbsoluteUrl("/"),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: "MYST Money – RBI-Registered Loan & Lender Discovery Platform India",
    description:
      "Compare 38+ RBI-registered Scheduled Banks and NBFCs via soft eligibility checks and unlock direct application portals without broker spam.",
    url: toAbsoluteUrl("/"),
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: toAbsoluteUrl(DEFAULT_OG_IMAGE.url),
        width: DEFAULT_OG_IMAGE.width,
        height: DEFAULT_OG_IMAGE.height,
        alt: DEFAULT_OG_IMAGE.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MYST Money – RBI-Registered Loan & Lender Discovery Platform India",
    description:
      "Compare 38+ RBI-registered banks & NBFCs via soft CIBIL checks for a flat ₹99 assessment fee.",
    images: [
      {
        url: toAbsoluteUrl(DEFAULT_OG_IMAGE.url),
        alt: DEFAULT_OG_IMAGE.alt,
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-white text-slate-900 font-sans">
        <JsonLd data={buildGlobalOrganizationAndWebsiteSchema()} />
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
