const fs = require("fs");
const path = require("path");

const base = "https://www.guy-plumber.co.il";
const root = path.resolve(__dirname, "..");

const serviceSlugs = [
  "אינסטלטור",
  "ביובית",
  "פתיחת-סתימות",
  "איתור-נזילות",
  "צילום-קווי-ביוב",
  "שאיבות-ביוב",
  "שאיבת-הצפות",
  "אינסטלטור-חירום",
];

const cityRows = [
  ["תל-אביב", "אינסטלטור-בתל-אביב", "ביובית-בתל-אביב"],
  ["רמת-גן", "אינסטלטור-ברמת-גן", "ביובית-ברמת-גן"],
  ["גבעתיים", "אינסטלטור-בגבעתיים", "ביובית-בגבעתיים"],
  ["חולון", "אינסטלטור-בחולון", "ביובית-בחולון"],
  ["בת-ים", "אינסטלטור-בבת-ים", "ביובית-בבת-ים"],
  ["ראשון-לציון", "אינסטלטור-בראשון-לציון", "ביובית-בראשון-לציון"],
  ["רחובות", "אינסטלטור-ברחובות", "ביובית-ברחובות"],
  ["אשדוד", "אינסטלטור-באשדוד", "ביובית-באשדוד"],
  ["אשקלון", "אינסטלטור-באשקלון", "ביובית-באשקלון"],
  ["קריית-גת", "אינסטלטור-בקריית-גת", "ביובית-בקריית-גת"],
];

const citySlugs = cityRows.flatMap((row) => [row[1], row[2]]);
const otherSlugs = ["אודות", "צור-קשר"];
const newRoutes = new Set([
  "/",
  ...serviceSlugs.map((slug) => `/${slug}`),
  ...citySlugs.map((slug) => `/${slug}`),
  ...otherSlugs.map((slug) => `/${slug}`),
]);

function getLocs(xml) {
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) =>
    match[1].trim(),
  );
}

function normalizeUrl(url) {
  const parsed = new URL(url);
  let decoded = decodeURIComponent(parsed.pathname);
  decoded = decoded.replace(/\/+$/, "");
  return decoded || "/";
}

function destinationFor(source) {
  if (newRoutes.has(source)) {
    return { destination: source, status: "preserved" };
  }

  const slug = source.replace(/^\//, "");
  const lower = slug.toLowerCase();
  const cleaned = slug
    .replace(/^(category|tag|glossary|product-category|product-tag|product)\//, "")
    .replace(/^author\//, "");

  if (source === "/") return { destination: "/", status: "preserved" };
  if (cleaned === "דף-404") return { destination: "/", status: "redirected" };
  if (cleaned === "בלוג" || cleaned === "שאלות-ותשובות") {
    return { destination: "/", status: "redirected" };
  }
  if (cleaned === "צור-קשר") {
    return { destination: "/צור-קשר", status: "preserved" };
  }

  if (
    lower.includes("my-account") ||
    lower.includes("cart") ||
    lower.includes("checkout") ||
    lower === "shop"
  ) {
    return { destination: "/צור-קשר", status: "redirected" };
  }

  if (lower.includes("author") || cleaned.includes("דרושים") || cleaned.includes("הכשרה")) {
    return { destination: "/אודות", status: "redirected" };
  }

  if (cleaned.includes("אינסטלטור")) {
    for (const [needle, plumberSlug] of cityRows.map((row) => [row[0], row[1]])) {
      if (cleaned.includes(needle)) {
        return { destination: `/${plumberSlug}`, status: "redirected" };
      }
    }
    return { destination: "/אינסטלטור", status: "redirected" };
  }

  if (cleaned.includes("הצפ")) {
    return { destination: "/שאיבת-הצפות", status: "redirected" };
  }

  if (
    cleaned.includes("נזיל") ||
    cleaned.includes("רטיב") ||
    cleaned.includes("לחות") ||
    cleaned.includes("תרמית") ||
    cleaned.includes("אקוסטי") ||
    cleaned.includes("פיצוץ") ||
    cleaned.includes("בלון-לחץ") ||
    cleaned.includes("חיישן-גז") ||
    cleaned.includes("דוח")
  ) {
    return { destination: "/איתור-נזילות", status: "redirected" };
  }

  if (
    cleaned.includes("מצלמת-ביוב") ||
    cleaned.includes("צילום") ||
    cleaned.includes("מיפוי") ||
    cleaned.includes("תשתיות")
  ) {
    return { destination: "/צילום-קווי-ביוב", status: "redirected" };
  }

  if (cleaned.includes("שאיב") || cleaned.includes("שומנים") || cleaned.includes("שפכים")) {
    return { destination: "/שאיבות-ביוב", status: "redirected" };
  }

  if (
    cleaned.includes("ביוב") ||
    cleaned.includes("בור-") ||
    cleaned.includes("קולחין") ||
    cleaned.includes("דלוחין")
  ) {
    return { destination: "/ביובית", status: "redirected" };
  }

  if (cleaned.includes("סתימ")) {
    return { destination: "/פתיחת-סתימות", status: "redirected" };
  }

  if (
    cleaned.includes("דוד") ||
    cleaned.includes("ברז") ||
    cleaned.includes("צנרת") ||
    cleaned.includes("מסנן") ||
    cleaned.includes("אסלה") ||
    cleaned.includes("כיור") ||
    cleaned.includes("כלים-סניטריים") ||
    cleaned.includes("לחץ-מים") ||
    cleaned.includes("שעון-מים") ||
    cleaned.includes("מרזב") ||
    cleaned.includes("אבנית") ||
    cleaned.includes("מגוף")
  ) {
    return { destination: "/אינסטלטור", status: "redirected" };
  }

  return { destination: "/", status: "redirected" };
}

async function main() {
  const indexXml = await (await fetch(`${base}/wp-sitemap.xml`)).text();
  const sitemapUrls = getLocs(indexXml);
  const oldUrlSet = new Set();

  for (const sitemapUrl of sitemapUrls) {
    const xml = await (await fetch(sitemapUrl)).text();
    for (const url of getLocs(xml)) oldUrlSet.add(url);
  }

  const oldUrls = [...oldUrlSet].sort((a, b) =>
    normalizeUrl(a).localeCompare(normalizeUrl(b), "he"),
  );
  const rows = oldUrls.map((oldUrl) => {
    const source = normalizeUrl(oldUrl);
    const result = destinationFor(source);
    return {
      oldUrl,
      source,
      newUrl: new URL(result.destination, base).toString(),
      destination: result.destination,
      status: result.status,
    };
  });

  const redirects = rows
    .filter((row) => row.status !== "preserved" && row.source !== row.destination)
    .map((row) => ({
      source: encodeURI(row.source),
      destination: row.destination,
      statusCode: 301,
    }));

  const uniqueRedirects = [];
  const seenSources = new Set();
  for (const redirect of redirects) {
    if (!seenSources.has(redirect.source)) {
      seenSources.add(redirect.source);
      uniqueRedirects.push(redirect);
    }
  }

  const newOnlyRows = [...newRoutes]
    .filter(
      (route) =>
        !rows.some((row) => row.destination === route && row.status === "preserved"),
    )
    .sort((a, b) => a.localeCompare(b, "he"))
    .map((route) => ({
      oldUrl: "NEW PAGE",
      source: "",
      newUrl: new URL(route, base).toString(),
      destination: route,
      status: "new",
    }));

  fs.mkdirSync(path.join(root, "src/data"), { recursive: true });
  fs.mkdirSync(path.join(root, "docs"), { recursive: true });

  fs.writeFileSync(
    path.join(root, "src/data/legacy-redirects.ts"),
    `export const legacyRedirects = ${JSON.stringify(uniqueRedirects, null, 2)};\n`,
    "utf8",
  );

  fs.writeFileSync(
    path.join(root, "docs/old-wordpress-urls.txt"),
    `${rows.map((row) => row.oldUrl).join("\n")}\n`,
    "utf8",
  );

  const migrationRows = [...rows, ...newOnlyRows];
  const md = [
    "# URL Migration Table",
    "",
    `Source: ${base}/wp-sitemap.xml`,
    `Collected URLs: ${rows.length}`,
    `Redirects generated: ${uniqueRedirects.length}`,
    "",
    "| Old URL | New URL | Status |",
    "| --- | --- | --- |",
    ...migrationRows.map(
      (row) => `| ${row.oldUrl} | ${row.newUrl} | ${row.status} |`,
    ),
    "",
  ].join("\n");

  fs.writeFileSync(path.join(root, "docs/url-migration.md"), md, "utf8");

  console.log(
    JSON.stringify(
      {
        sitemapFiles: sitemapUrls.length,
        oldUrls: rows.length,
        redirects: uniqueRedirects.length,
        preserved: rows.filter((row) => row.status === "preserved").length,
        newPages: newOnlyRows.length,
      },
      null,
      2,
    ),
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
