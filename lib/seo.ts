import type { Metadata } from "next";
import type { FaqItem } from "@/app/data/faqs";
import type { BlogPost } from "@/app/data/blogPosts";

export const SITE_URL = "https://mystmoney.in";
export const SITE_NAME = "MYST Money";
export const LEGAL_NAME = "MYST Technologies Private Limited";
export const CONTACT_EMAIL = "contact@mystmoney.in";
export const CONTACT_PHONE = "+91-9467101648";

export const BUSINESS_ADDRESS = {
  streetAddress: "167, Rattakhera, PO Kuttabadh",
  addressLocality: "Sirsa",
  addressRegion: "Haryana",
  postalCode: "125055",
  addressCountry: "IN",
};

export const DEFAULT_OG_IMAGE = {
  url: "/images/banner-1.jpg",
  width: 1376,
  height: 768,
  alt: "MYST Money – RBI-Registered Loan & Lender Discovery Platform in India",
};

export function toAbsoluteUrl(path = "/"): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  canonicalPath?: string;
  keywords?: string[];
  ogType?: "website" | "article";
  image?: {
    url: string;
    width?: number;
    height?: number;
    alt: string;
  };
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  canonicalPath,
  keywords,
  ogType = "website",
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
}: PageSeoInput): Metadata {
  const canonicalUrl = toAbsoluteUrl(canonicalPath || path);
  const absoluteImageUrl = toAbsoluteUrl(image.url);

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: true,
            googleBot: {
              index: false,
              follow: true,
            },
          },
        }
      : {}),
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: ogType,
      images: [
        {
          url: absoluteImageUrl,
          ...(image.width ? { width: image.width } : {}),
          ...(image.height ? { height: image.height } : {}),
          alt: image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: absoluteImageUrl,
          alt: image.alt,
        },
      ],
    },
  };
}

export function buildGlobalOrganizationAndWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        legalName: LEGAL_NAME,
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: toAbsoluteUrl("/logo-2.png"),
          width: 1774,
          height: 592,
        },
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        address: {
          "@type": "PostalAddress",
          ...BUSINESS_ADDRESS,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            telephone: CONTACT_PHONE,
            email: CONTACT_EMAIL,
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
          {
            "@type": "ContactPoint",
            contactType: "grievance officer",
            telephone: CONTACT_PHONE,
            email: CONTACT_EMAIL,
            areaServed: "IN",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en-IN",
      },
    ],
  };
}

export interface BreadcrumbSchemaItem {
  name: string;
  path?: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbSchemaItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      ...(item.path ? { item: toAbsoluteUrl(item.path) } : {}),
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export function buildWebPageSchema({
  type = "WebPage",
  path,
  name,
  description,
}: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "FAQPage";
  path: string;
  name: string;
  description: string;
}) {
  const pageUrl = toAbsoluteUrl(path);
  return {
    "@type": type,
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name,
    description,
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
    inLanguage: "en-IN",
  };
}

export function buildServiceSchema({
  path,
  name,
  description,
  serviceType,
  feeInr,
}: {
  path: string;
  name: string;
  description: string;
  serviceType: string;
  feeInr?: string;
}) {
  return {
    "@type": "Service",
    "@id": `${toAbsoluteUrl(path)}#service`,
    name,
    description,
    serviceType,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    ...(feeInr
      ? {
          offers: {
            "@type": "Offer",
            price: feeInr,
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            url: toAbsoluteUrl(path),
          },
        }
      : {}),
  };
}

export function buildBlogSchema(posts: BlogPost[]) {
  const blogUrl = toAbsoluteUrl("/blog");
  return {
    "@type": "Blog",
    "@id": `${blogUrl}#blog`,
    url: blogUrl,
    name: "MYST Money Financial Insights & Borrowing Guides",
    description:
      "Educational borrowing guides, CIBIL credit score optimization tips, and RBI digital lending compliance explainers.",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${blogUrl}#${post.id}`,
      headline: post.title,
      description: post.excerpt,
      articleSection: post.category,
      datePublished: post.publishedIso,
      image: {
        "@type": "ImageObject",
        url: toAbsoluteUrl(post.image),
        width: post.imageWidth,
        height: post.imageHeight,
      },
      author: {
        "@type": "Person",
        name: post.authorName,
      },
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      mainEntityOfPage: {
        "@id": `${blogUrl}#webpage`,
      },
    })),
  };
}

export function buildContactPageEntitySchema() {
  return {
    "@type": "FinancialService",
    "@id": `${SITE_URL}/#localoffice`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    image: toAbsoluteUrl("/images/banner-1.jpg"),
    telephone: CONTACT_PHONE,
    email: CONTACT_EMAIL,
    address: {
      "@type": "PostalAddress",
      ...BUSINESS_ADDRESS,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    parentOrganization: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildGraph(nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
