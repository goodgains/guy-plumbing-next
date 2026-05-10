import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog-posts";
import { business } from "@/data/business";
import { sitePages } from "@/data/site-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = Array.from(new Set([
    "/",
    ...sitePages.map((page) => `/${page.slug}`),
    "/blog",
    ...blogPosts.map((post) => `/blog/${post.slug}`),
  ]));

  return routes.map((route) => {
    const blogPost = blogPosts.find((post) => route === `/blog/${post.slug}`);

    return {
      url: new URL(route, business.baseUrl).toString(),
      lastModified: blogPost?.updated ?? now,
      changeFrequency: route === "/" || route === "/blog" ? "weekly" : "monthly",
      priority:
        route === "/"
          ? 1
          : route === "/blog"
            ? 0.75
            : route.startsWith("/blog/")
              ? 0.62
              : route.includes("ביובית-") || route.includes("אינסטלטור-")
                ? 0.8
                : 0.7,
    };
  });
}
