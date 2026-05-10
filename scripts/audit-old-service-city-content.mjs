import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const baseUrl = "https://www.guy-plumber.co.il";

const cityNeedles = [
  "תל-אביב",
  "רמת-גן",
  "גבעתיים",
  "חולון",
  "בת-ים",
  "ראשון-לציון",
  "רחובות",
  "אור-יהודה",
  "באר-יעקב",
  "הרצליה",
  "יהוד",
  "יפו",
  "נס-ציונה",
  "סביון",
  "פתח-תקווה",
  "קרית-אונו",
  "קריית-אונו",
  "רמת-אביב",
  "רמת-השרון",
  "מודיעין",
];

const serviceNeedles = [
  "אינסטלטור",
  "ביובית",
  "שאיבת",
  "שאיבות",
  "סתימה",
  "סתימות",
  "איתור",
  "נזילות",
  "פיצוץ",
  "מצלמה",
  "צילום",
  "קווי-ביוב",
  "ביוב",
  "צנרת",
  "ברזים",
  "אסלה",
  "דודי-שמש",
  "לחץ-מים",
  "רטיבות",
  "בלון-לחץ",
  "תרמית",
  "אקוסטי",
  "מיפוי",
];

const routeMap = [
  { route: "/אינסטלטור", match: ["אינסטלטור", "צנרת", "ברז", "אסלה", "לחץ מים", "דודי שמש"] },
  { route: "/ביובית", match: ["ביובית", "ביוב", "בור", "שופכין", "קולחין", "דלוחין"] },
  { route: "/פתיחת-סתימות", match: ["פתיחת סתימה", "פתיחת סתימות", "סתימות", "כיור", "שירותים"] },
  { route: "/איתור-נזילות", match: ["איתור נזילות", "נזילה", "רטיבות", "פיצוץ", "מצלמה תרמית", "אקוסטי", "בלון לחץ"] },
  { route: "/צילום-קווי-ביוב", match: ["צילום קווי ביוב", "מצלמת ביוב", "מיפוי תשתיות", "צילום", "תשתיות"] },
  { route: "/שאיבות-ביוב", match: ["שאיבת ביוב", "שאיבות ביוב", "בור שומן", "שומנים", "שפכים"] },
  { route: "/שאיבת-הצפות", match: ["שאיבת הצפות", "הצפה", "הצפות", "חניון", "מקלט"] },
];

function decodeEntities(value = "") {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number.parseInt(dec, 10)))
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function stripHtml(html = "") {
  return decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  );
}

function getHeadings(html = "") {
  return [...html.matchAll(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/gi)]
    .map((match) => stripHtml(match[1]))
    .filter(Boolean)
    .slice(0, 14);
}

function normalizeSlug(slug = "") {
  return decodeURIComponent(slug).replace(/^\/|\/$/g, "");
}

function wordFrequency(text) {
  const allowed = [
    "אינסטלטור",
    "ביובית",
    "פתיחת סתימות",
    "פתיחת סתימה",
    "סתימות",
    "סתימה",
    "איתור נזילות",
    "נזילות מים",
    "מצלמה תרמית",
    "מצלמת ביוב",
    "צילום קווי ביוב",
    "שאיבת ביוב",
    "שאיבות ביוב",
    "שאיבת הצפות",
    "ביוב",
    "צנרת",
    "רטיבות",
    "שורשים",
    "שומנים",
    "בור שומן",
    "לחץ מים",
    "בלון לחץ",
    "מכשיר אקוסטי",
    "מד לחות",
    "פיצוץ בצנרת",
    "שירות חירום",
    "24 שעות",
  ];

  return allowed
    .map((phrase) => ({
      phrase,
      count: (text.match(new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) ?? []).length,
    }))
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count || a.phrase.localeCompare(b.phrase, "he"));
}

function isImportant(item) {
  const slug = normalizeSlug(item.slug);
  const haystack = `${slug} ${stripHtml(item.title?.rendered ?? "")} ${stripHtml(item.yoast_head_json?.title ?? "")}`;
  return [...cityNeedles, ...serviceNeedles].some((needle) => haystack.includes(needle));
}

function classifyRoutes(item, text) {
  const slug = normalizeSlug(item.slug);
  const title = stripHtml(item.title?.rendered ?? "");
  const seoTitle = stripHtml(item.yoast_head_json?.title ?? "");
  const headings = getHeadings(item.content?.rendered ?? "").join(" ");
  const haystack = `${slug.replace(/-/g, " ")} ${title} ${seoTitle} ${headings} ${text.slice(0, 1200)}`;
  const routes = new Set();

  for (const route of routeMap) {
    if (route.match.some((needle) => haystack.includes(needle))) {
      routes.add(route.route);
    }
  }

  for (const city of cityNeedles) {
    if (slug.includes(`אינסטלטור-ב${city}`) || slug.includes(`שירותי-אינסטלטור-ב${city}`)) {
      routes.add(`/אינסטלטור-ב${city}`);
    }
    if (slug.includes(`מאתר-נזילות-מים-ב${city}`)) {
      routes.add("/איתור-נזילות");
    }
  }

  return [...routes];
}

async function fetchCollection(type) {
  const all = [];
  for (let page = 1; page <= 10; page += 1) {
    const url = `${baseUrl}/wp-json/wp/v2/${type}?per_page=100&page=${page}&_fields=id,slug,link,title,content,excerpt,yoast_head_json,modified`;
    const response = await fetch(url);
    if (response.status === 400 || response.status === 404) break;
    if (!response.ok) {
      throw new Error(`Failed ${url}: ${response.status} ${response.statusText}`);
    }
    const rows = await response.json();
    if (!rows.length) break;
    all.push(...rows.map((row) => ({ ...row, type })));
    if (rows.length < 100) break;
  }
  return all;
}

function excerpt(text, length = 520) {
  return text.length > length ? `${text.slice(0, length).trim()}...` : text;
}

async function main() {
  const [pages, posts] = await Promise.all([fetchCollection("pages"), fetchCollection("posts")]);
  const items = [...pages, ...posts]
    .filter(isImportant)
    .map((item) => {
      const text = stripHtml(item.content?.rendered ?? "");
      const routes = classifyRoutes(item, text);
      return {
        type: item.type,
        id: item.id,
        slug: normalizeSlug(item.slug),
        link: item.link,
        title: stripHtml(item.title?.rendered ?? ""),
        seoTitle: stripHtml(item.yoast_head_json?.title ?? ""),
        seoDescription: stripHtml(item.yoast_head_json?.description ?? ""),
        modified: item.modified,
        routes,
        headings: getHeadings(item.content?.rendered ?? ""),
        keywordHits: wordFrequency(text),
        excerpt: excerpt(text),
      };
    })
    .sort((a, b) => a.slug.localeCompare(b.slug, "he"));

  const byRoute = {};
  for (const item of items) {
    for (const route of item.routes) {
      byRoute[route] ??= [];
      byRoute[route].push({
        slug: item.slug,
        link: item.link,
        title: item.title,
        keywordHits: item.keywordHits.slice(0, 10),
      });
    }
  }

  const outDir = path.join(root, "docs");
  await fs.mkdir(outDir, { recursive: true });
  await fs.writeFile(
    path.join(outDir, "old-service-city-content-audit.json"),
    JSON.stringify({ generatedAt: new Date().toISOString(), total: items.length, items, byRoute }, null, 2),
    "utf8",
  );

  const markdown = [
    "# Old WordPress Service/City Content Audit",
    "",
    `Generated: ${new Date().toISOString()}`,
    "",
    `Important old items reviewed: ${items.length}`,
    "",
    "## Source Coverage By New Route",
    "",
    ...Object.entries(byRoute)
      .sort(([a], [b]) => a.localeCompare(b, "he"))
      .flatMap(([route, sources]) => [
        `### ${route}`,
        "",
        ...sources.map(
          (source) =>
            `- ${source.title || source.slug} — ${source.link} — keywords: ${source.keywordHits
              .map((hit) => `${hit.phrase} (${hit.count})`)
              .join(", ")}`,
        ),
        "",
      ]),
    "## Reviewed Source Pages",
    "",
    ...items.flatMap((item) => [
      `### ${item.title || item.slug}`,
      "",
      `- Source: ${item.link}`,
      `- Slug: \`${item.slug}\``,
      `- Type: ${item.type}`,
      `- New route candidates: ${item.routes.join(", ") || "needs manual review"}`,
      `- SEO title: ${item.seoTitle}`,
      `- SEO description: ${item.seoDescription}`,
      `- Headings: ${item.headings.join(" | ")}`,
      `- Keyword hits: ${item.keywordHits.map((hit) => `${hit.phrase} (${hit.count})`).join(", ")}`,
      "",
      item.excerpt,
      "",
    ]),
  ].join("\n");

  await fs.writeFile(path.join(outDir, "old-service-city-content-audit.md"), markdown, "utf8");
  console.log(`Audited ${items.length} old WordPress service/city items.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
