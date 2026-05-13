import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog-posts";
import { business } from "@/data/business";
import { glossaryEntries } from "@/data/glossary";
import { sitePages } from "@/data/site-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = Array.from(
    new Set([
      "/",
      ...sitePages.map((page) => `/${page.slug}`),
      "/גלריה",
      "/blog",
      ...blogPosts.map((post) => `/blog/${post.slug}`),
      "/glossary",
      ...glossaryEntries.map((entry) => `/glossary/${entry.slug}`),
    ]),
  );

  return routes.map((route) => {
    const blogPost = blogPosts.find((post) => route === `/blog/${post.slug}`);

    return {
      url: new URL(route, business.baseUrl).toString(),
      lastModified: blogPost?.updated ?? now,
      changeFrequency: route === "/" || route === "/גלריה" || route === "/blog" || route === "/glossary" ? "weekly" : "monthly",
      priority:
        route === "/"
          ? 1
          : route === "/גלריה" || route === "/blog" || route === "/glossary"
            ? 0.75
            : route.startsWith("/blog/")
              ? 0.62
              : route.startsWith("/glossary/")
                ? 0.58
                : route.includes("ביובית-") || route.includes("אינסטלטור-")
                  ? 0.8
                  : 0.7,
    };
  });
}
