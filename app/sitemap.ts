import type { MetadataRoute } from "next";
import { toAbsoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

const ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/lenders", changeFrequency: "weekly", priority: 0.9 },
  { path: "/loan-categories", changeFrequency: "weekly", priority: 0.9 },
  { path: "/loan-categories/salaried", changeFrequency: "monthly", priority: 0.85 },
  { path: "/loan-categories/business", changeFrequency: "monthly", priority: 0.85 },
  { path: "/loan-categories/instant", changeFrequency: "monthly", priority: 0.85 },
  { path: "/loan-categories/personal", changeFrequency: "monthly", priority: 0.85 },
  { path: "/loan-categories/home", changeFrequency: "monthly", priority: 0.85 },
  { path: "/loan-categories/gold", changeFrequency: "monthly", priority: 0.85 },
  { path: "/loan-categories/education", changeFrequency: "monthly", priority: 0.85 },
  { path: "/loan-categories/lap", changeFrequency: "monthly", priority: 0.85 },
  { path: "/how-it-works", changeFrequency: "monthly", priority: 0.8 },
  { path: "/why-myst", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.75 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.75 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  { path: "/security", changeFrequency: "monthly", priority: 0.65 },
  { path: "/grievance", changeFrequency: "yearly", priority: 0.5 },
  { path: "/refund-policy", changeFrequency: "yearly", priority: 0.5 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.4 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-06T00:00:00.000Z");

  return ROUTES.map((route) => ({
    url: toAbsoluteUrl(route.path),
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
