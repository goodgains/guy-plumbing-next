import type { MetadataRoute } from "next";
import { business } from "@/data/business";

const allowIndexing = process.env.ALLOW_INDEXING === "true";

export default function robots(): MetadataRoute.Robots {
  return allowIndexing
    ? {
        rules: {
          userAgent: "*",
          allow: "/",
        },
        sitemap: `${business.baseUrl}/sitemap.xml`,
      }
    : {
        rules: {
          userAgent: "*",
          disallow: "/",
        },
      };
}
