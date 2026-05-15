import { notFound } from "next/navigation";
import { BlogArticle } from "@/components/BlogArticle";
import { allBlogSlugs, getBlogPostBySlug } from "@/data/blog-posts";
import { buildMetadata } from "@/lib/seo";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return allBlogSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(decodeURIComponent(slug));

  if (!post) {
    return buildMetadata({
      title: "מאמר לא נמצא",
      description: "המאמר המבוקש לא נמצא.",
      path: "/blog",
    });
  }

  return buildMetadata({
    title: post.seoTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(decodeURIComponent(slug));

  if (!post) {
    notFound();
  }

  return <BlogArticle post={post} />;
}
