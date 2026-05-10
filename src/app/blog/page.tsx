import { BlogIndex } from "@/components/BlogIndex";
import { JsonLd } from "@/components/JsonLd";
import { blogPosts } from "@/data/blog-posts";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/schema";
import { absoluteUrl, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "בלוג אינסטלציה וביובית | מדריכים מקצועיים",
  description:
    "מדריכי אינסטלציה, ביובית, פתיחת סתימות ואיתור נזילות בעברית ברורה, עם קישורים לשירותים הרלוונטיים וקריאה מהירה לפעולה.",
  path: "/blog",
  image: "/images/field/sewer-jetting-van.jpeg",
});

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "בית", path: "/" },
            { name: "בלוג", path: "/blog" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "בלוג אינסטלציה וביובית",
            description: "מדריכים מקצועיים על אינסטלציה, ביובית, סתימות ונזילות.",
            url: absoluteUrl("/blog"),
            blogPost: blogPosts.map((post) => ({
              "@type": "BlogPosting",
              headline: post.title,
              url: absoluteUrl(`/blog/${post.slug}`),
            })),
          },
        ]}
      />
      <BlogIndex />
    </>
  );
}
