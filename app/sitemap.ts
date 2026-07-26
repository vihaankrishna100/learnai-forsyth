import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

const pages = [
  "",
  "/about",
  "/curriculum",
  "/services",
  "/events",
  "/webinars",
  "/blog",
  "/team",
  "/join",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const pageEntries: MetadataRoute.Sitemap = pages.map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "/blog" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  const postEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...pageEntries, ...postEntries];
}
