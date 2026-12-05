import type { Metadata } from "next";
import BlogClient from "./BlogClient";
import { JsonLd } from "../components/JsonLd";
import { BLOG_POSTS } from "../data/blogPosts";
import {
  buildBlogSchema,
  buildBreadcrumbSchema,
  buildGraph,
  buildPageMetadata,
  buildWebPageSchema,
} from "@/lib/seo";

const PAGE_TITLE = "Financial Insights, CIBIL Tips & RBI Lending Guides";
const PAGE_DESC =
  "Read expert guides on boosting your CIBIL score above 750, understanding RBI Digital Lending Guidelines 2026, and comparing loan APR interest rates.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESC,
  path: "/blog",
  keywords: [
    "CIBIL score improvement guide",
    "RBI digital lending guidelines 2026",
    "reducing balance vs flat interest rate",
    "MYST Money financial blog",
    "personal loan tips India",
  ],
  image: {
    url: "/images/blog-rbi.jpg",
    width: 1200,
    height: 802,
    alt: "MYST Money financial insights, CIBIL optimization guides, and RBI lending updates",
  },
});

export default function BlogPage() {
  const schema = buildGraph([
    buildWebPageSchema({
      type: "CollectionPage",
      path: "/blog",
      name: PAGE_TITLE,
      description: PAGE_DESC,
    }),
    buildBlogSchema(BLOG_POSTS),
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog & Insights", path: "/blog" },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <BlogClient />
    </>
  );
}
