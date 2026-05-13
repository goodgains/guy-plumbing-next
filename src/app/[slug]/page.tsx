import { notFound, permanentRedirect } from "next/navigation";
import { PageRenderer } from "@/components/PageRenderer";
import { VideoGalleryPage } from "@/components/VideoGalleryPage";
import { getBlogPostByLegacySlug } from "@/data/blog-posts";
import { allPageSlugs, getPageBySlug } from "@/data/site-pages";
import { buildMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return [...allPageSlugs, "גלריה"].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);

  if (decodedSlug === "גלריה") {
    return buildMetadata({
      title: "גלריית וידאו | עבודות אינסטלציה וביובית מהשטח",
      description:
        "סרטוני עבודה אמיתיים של גיא האינסטלטור: איתור נזילות, צילום קווי ביוב, פתיחת סתימות, ביובית, בדיקות לחץ ותיקוני צנרת.",
      path: "/גלריה",
      image: "/images/cinematic/work-gallery-collage.png",
    });
  }

  const page = getPageBySlug(decodedSlug);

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

  if (decodedSlug === "גלריה") {
    return <VideoGalleryPage />;
  }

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
