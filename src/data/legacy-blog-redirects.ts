import { blogPosts } from "./blog-posts";

type LegacyRedirect = {
  source: string;
  destination: string;
  statusCode: 301;
};

function sourceVariants(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const withTrailingSlash = normalized.endsWith("/") ? normalized : `${normalized}/`;
  return Array.from(new Set([normalized, withTrailingSlash, encodeURI(normalized), encodeURI(withTrailingSlash)]));
}

function redirect(path: string, destination: string): LegacyRedirect[] {
  return sourceVariants(path).map((source) => ({
    source,
    destination,
    statusCode: 301,
  }));
}

const supplementalRedirects: LegacyRedirect[] = [
  ...redirect("בלוג", "/blog"),
  ...redirect("סרטוני-אינסטלציה", "/blog"),
  ...redirect("דרושים", "/blog"),
  ...redirect("גילוי-נזילות-מים", "/blog/איתור-נזילות-מים"),
  ...redirect("החלפת-צנרת-ברזל", "/blog/התקנת-צנרת-מים"),
  ...redirect("התקנת-מסנני-מים", "/blog/5-סיבות-למה-כדאי-להתקין-מסנני-מים"),
  ...redirect("התקנת-כלים-סניטריים", "/אינסטלטור"),
  ...redirect("דף-404", "/"),
  ...redirect("cart", "/"),
  ...redirect("checkout", "/"),
  ...redirect("glossary", "/blog"),
  ...redirect("my-account", "/"),
  ...redirect("shop", "/"),
];

const articleRedirects = blogPosts.flatMap((post) =>
  [post.slug, ...(post.oldSlugs ?? [])].flatMap((slug) => redirect(slug, `/blog/${post.slug}`)),
);

export const legacyBlogRedirects: LegacyRedirect[] = [
  {
    source: "/category/:path*",
    destination: "/blog",
    statusCode: 301,
  },
  ...supplementalRedirects,
  ...articleRedirects,
];
