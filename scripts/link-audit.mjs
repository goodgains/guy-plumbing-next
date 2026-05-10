const baseUrl = process.argv[2];

if (!baseUrl) {
  console.error("Usage: node scripts/link-audit.mjs <preview-url>");
  process.exit(1);
}

const expectedPhone = "tel:052-887-8875";
const expectedWhatsapp = "https://wa.me/972528878875";
const htmlRoutes = [
  "/",
  "/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8",
  "/%D7%91%D7%99%D7%95%D7%91%D7%99%D7%AA",
  "/%D7%A4%D7%AA%D7%99%D7%97%D7%AA-%D7%A1%D7%AA%D7%99%D7%9E%D7%95%D7%AA",
  "/%D7%90%D7%99%D7%AA%D7%95%D7%A8-%D7%A0%D7%96%D7%99%D7%9C%D7%95%D7%AA",
  "/%D7%A6%D7%99%D7%9C%D7%95%D7%9D-%D7%A7%D7%95%D7%95%D7%99-%D7%91%D7%99%D7%95%D7%91",
  "/%D7%A9%D7%90%D7%99%D7%91%D7%95%D7%AA-%D7%91%D7%99%D7%95%D7%91",
  "/%D7%A9%D7%90%D7%99%D7%91%D7%AA-%D7%94%D7%A6%D7%A4%D7%95%D7%AA",
  "/%D7%A6%D7%95%D7%A8-%D7%A7%D7%A9%D7%A8",
  "/%D7%90%D7%95%D7%93%D7%95%D7%AA",
  "/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8-%D7%91%D7%AA%D7%9C-%D7%90%D7%91%D7%99%D7%91",
  "/%D7%91%D7%99%D7%95%D7%91%D7%99%D7%AA-%D7%91%D7%AA%D7%9C-%D7%90%D7%91%D7%99%D7%91",
  "/blog",
  "/blog/%D7%A1%D7%95%D7%93%D7%94-%D7%A7%D7%90%D7%95%D7%A1%D7%98%D7%99%D7%AA-%D7%9E%D7%99%D7%93%D7%A2-%D7%95%D7%94%D7%95%D7%A8%D7%90%D7%95%D7%AA-%D7%A9%D7%99%D7%9E%D7%95%D7%A9",
];
const servicePaths = [
  "/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8",
  "/%D7%91%D7%99%D7%95%D7%91%D7%99%D7%AA",
  "/%D7%A4%D7%AA%D7%99%D7%97%D7%AA-%D7%A1%D7%AA%D7%99%D7%9E%D7%95%D7%AA",
  "/%D7%90%D7%99%D7%AA%D7%95%D7%A8-%D7%A0%D7%96%D7%99%D7%9C%D7%95%D7%AA",
  "/%D7%A6%D7%99%D7%9C%D7%95%D7%9D-%D7%A7%D7%95%D7%95%D7%99-%D7%91%D7%99%D7%95%D7%91",
  "/%D7%A9%D7%90%D7%99%D7%91%D7%95%D7%AA-%D7%91%D7%99%D7%95%D7%91",
  "/%D7%A9%D7%90%D7%99%D7%91%D7%AA-%D7%94%D7%A6%D7%A4%D7%95%D7%AA",
];
const plumberCityPrefix = "/%D7%90%D7%99%D7%A0%D7%A1%D7%98%D7%9C%D7%98%D7%95%D7%A8-%D7%91";
const sewerCityPrefix = "/%D7%91%D7%99%D7%95%D7%91%D7%99%D7%AA-%D7%91";
const leakCityPrefix = "/%D7%9E%D7%90%D7%AA%D7%A8-%D7%A0%D7%96%D7%99%D7%9C%D7%95%D7%AA";

function unique(items) {
  return Array.from(new Set(items));
}

function toPreviewUrl(path) {
  return new URL(path, baseUrl).toString();
}

function extractHrefs(html) {
  return unique(
    Array.from(html.matchAll(/\shref="([^"]+)"/g))
      .map((match) => match[1])
      .filter((href) => href && !href.startsWith("#")),
  );
}

const sitemapText = await fetch(toPreviewUrl("/sitemap.xml")).then((response) => response.text());
const sitemapPaths = unique(
  Array.from(sitemapText.matchAll(/<loc>(.*?)<\/loc>/g)).map((match) => new URL(match[1]).pathname),
);

const hrefs = [];
const routeStatuses = [];

for (const route of htmlRoutes) {
  const response = await fetch(toPreviewUrl(route), { redirect: "manual" });
  const html = await response.text();
  routeStatuses.push({
    route,
    status: response.status,
    noindex: route === "/" ? html.includes("noindex") : undefined,
  });
  hrefs.push(...extractHrefs(html));
}

const uniqueHrefs = unique(hrefs);
const internalHrefs = uniqueHrefs.filter((href) => href.startsWith("/"));
const phoneHrefs = uniqueHrefs.filter((href) => href.startsWith("tel:"));
const whatsappHrefs = uniqueHrefs.filter((href) => href.includes("wa.me/"));
const externalHrefs = uniqueHrefs.filter(
  (href) => !href.startsWith("/") && !href.startsWith("tel:") && !href.includes("wa.me/"),
);

const internalChecks = [];
for (const href of internalHrefs) {
  const response = await fetch(toPreviewUrl(href), { redirect: "manual" });
  internalChecks.push({
    href,
    status: response.status,
    location: response.headers.get("location"),
  });
}

const brokenInternal = internalChecks.filter((item) => item.status >= 400);
const unexpectedPhone = phoneHrefs.filter((href) => href !== expectedPhone);
const unexpectedWhatsapp = whatsappHrefs.filter((href) => href !== expectedWhatsapp);

const result = {
  routesChecked: routeStatuses,
  hrefs: {
    total: uniqueHrefs.length,
    internal: internalHrefs.length,
    external: externalHrefs.length,
    phone: phoneHrefs,
    whatsapp: whatsappHrefs,
    brokenInternal,
    unexpectedPhone,
    unexpectedWhatsapp,
  },
  sitemap: {
    total: sitemapPaths.length,
    hasHomepage: sitemapPaths.includes("/"),
    servicePages: sitemapPaths.filter((path) => servicePaths.includes(path)).length,
    plumberCityPages: sitemapPaths.filter((path) => path.startsWith(plumberCityPrefix)).length,
    sewerCityPages: sitemapPaths.filter((path) => path.startsWith(sewerCityPrefix)).length,
    leakCityPages: sitemapPaths.filter((path) => path.startsWith(leakCityPrefix)).length,
    blogPages: sitemapPaths.filter((path) => path.startsWith("/blog/")).length,
  },
};

console.log(JSON.stringify(result, null, 2));

if (brokenInternal.length || unexpectedPhone.length || unexpectedWhatsapp.length) {
  process.exit(1);
}
