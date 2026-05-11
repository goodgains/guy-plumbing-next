import type { NextConfig } from "next";
import { legacyBlogRedirects } from "./src/data/legacy-blog-redirects";
import { legacyRedirects } from "./src/data/legacy-redirects";
import { glossaryEntries } from "./src/data/glossary";
import { sitePages } from "./src/data/site-pages";

function sourceVariants(route: string) {
  return [route, encodeURI(route)];
}

const preservedLegacySources = new Set(
  [
    ...sitePages.map((page) => `/${page.slug}`),
    "/glossary",
    ...glossaryEntries.map((entry) => `/glossary/${entry.slug}`),
  ].flatMap(sourceVariants),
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
      ...legacyBlogRedirects.filter(
        (redirect) => !preservedLegacySources.has(redirect.source) && !manualSeoSources.has(redirect.source),
      ),
      ...legacyRedirects.filter(
        (redirect) => !preservedLegacySources.has(redirect.source) && !manualSeoSources.has(redirect.source),
      ),
    ];
  },
};

export default nextConfig;
