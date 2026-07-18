import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site.config";
import { blogPosts } from "@/data/blog-posts";
import { practiceAreas } from "@/data/practice-areas";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/resultados`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/blog`, changeFrequency: "weekly", priority: 0.8 },
  ];

  const areaRoutes: MetadataRoute.Sitemap = practiceAreas.map((area) => ({
    url: `${base}/areas-de-atuacao/${area.slug}`,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const postRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...areaRoutes, ...postRoutes];
}
