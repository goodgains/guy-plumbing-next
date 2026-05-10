import type { NextConfig } from "next";
import { legacyBlogRedirects } from "./src/data/legacy-blog-redirects";
import { legacyRedirects } from "./src/data/legacy-redirects";
import { sitePages } from "./src/data/site-pages";

const preservedLegacySources = new Set(
  sitePages.flatMap((page) => {
    const source = `/${page.slug}`;
    return [source, encodeURI(source)];
  }),
);

const manualSeoRedirects = [
  {
    source: "/שירותי-אינסטלטור-במודיעין",
    destination: "/אינסטלטור-במודיעין",
    statusCode: 301,
  },
  {
    source: encodeURI("/שירותי-אינסטלטור-במודיעין"),
    destination: "/אינסטלטור-במודיעין",
    statusCode: 301,
  },
] as const;

const manualSeoSources = new Set(manualSeoRedirects.map((redirect) => redirect.source));

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...manualSeoRedirects,
      ...legacyBlogRedirects.filter((redirect) => !manualSeoSources.has(redirect.source)),
      ...legacyRedirects.filter(
        (redirect) => !preservedLegacySources.has(redirect.source) && !manualSeoSources.has(redirect.source),
      ),
    ];
  },
};

export default nextConfig;
