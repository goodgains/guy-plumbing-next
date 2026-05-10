import type { MetadataRoute } from "next";
import { business } from "@/data/business";

const isPreviewDeployment = process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";

export default function robots(): MetadataRoute.Robots {
  if (isPreviewDeployment) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${business.baseUrl}/sitemap.xml`,
  };
}
