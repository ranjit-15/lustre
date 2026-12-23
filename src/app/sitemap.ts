import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { WELLNESS_ARTICLES } from "@/lib/wellness-content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");

  const staticRoutes = [
    "/",
    "/about/",
    "/contact/",
    "/privacy-policy/",
    "/terms-of-service/",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "/" ? 1.0 : 0.5,
  }));

  const guideRoutes = WELLNESS_ARTICLES.map((article) => ({
    url: `${baseUrl}/guides/${article.slug}/`,
    lastModified: new Date(`${article.publishedAt}T00:00:00Z`),
    changeFrequency: "monthly" as const,
    priority: article.featured ? 0.9 : 0.7,
  }));

  return [...staticRoutes, ...guideRoutes];
}
