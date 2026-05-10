import { notFound, permanentRedirect } from "next/navigation";
import { PageRenderer } from "@/components/PageRenderer";
import { getBlogPostByLegacySlug } from "@/data/blog-posts";
import { allPageSlugs, getPageBySlug } from "@/data/site-pages";
import { buildMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return allPageSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const page = getPageBySlug(decodeURIComponent(slug));

  if (!page) {
    return buildMetadata({
      title: "עמוד לא נמצא",
      description: "העמוד המבוקש לא נמצא.",
      path: `/${slug}`,
    });
  }

  return buildMetadata({
    title: page.seoTitle,
    description: page.description,
    path: `/${page.slug}`,
    image: page.image,
  });
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const page = getPageBySlug(decodedSlug);

  if (!page) {
    const blogPost = getBlogPostByLegacySlug(decodedSlug);

    if (blogPost) {
      permanentRedirect(`/blog/${blogPost.slug}`);
    }

    notFound();
  }

  return <PageRenderer page={page} />;
}
