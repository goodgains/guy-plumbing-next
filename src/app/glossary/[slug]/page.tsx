import { notFound } from "next/navigation";
import { GlossaryArticle } from "@/components/GlossaryArticle";
import { getGlossaryEntryBySlug, glossarySlugs } from "@/data/glossary";
import { buildMetadata } from "@/lib/seo";

type GlossaryEntryPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return glossarySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: GlossaryEntryPageProps) {
  const { slug } = await params;
  const entry = getGlossaryEntryBySlug(decodeURIComponent(slug));

  if (!entry) {
    return buildMetadata({
      title: "ערך לא נמצא",
      description: "הערך המבוקש לא נמצא במילון האינסטלציה.",
      path: "/glossary",
    });
  }

  return buildMetadata({
    title: entry.seoTitle,
    description: entry.description,
    path: `/glossary/${entry.slug}`,
    image: entry.image,
    type: "article",
  });
}

export default async function GlossaryEntryPage({ params }: GlossaryEntryPageProps) {
  const { slug } = await params;
  const entry = getGlossaryEntryBySlug(decodeURIComponent(slug));

  if (!entry) {
    notFound();
  }

  return <GlossaryArticle entry={entry} />;
}
