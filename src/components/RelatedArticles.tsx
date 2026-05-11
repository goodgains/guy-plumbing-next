import { BlogCard } from "./BlogCard";
import type { BlogPost } from "@/data/blog-posts";

export function RelatedArticles({
  posts,
  title = "מדריכים קשורים",
  eyebrow = "ידע מקצועי",
}: {
  posts: BlogPost[];
  title?: string;
  eyebrow?: string;
}) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section className="cinematic-section relative overflow-hidden py-20 text-white md:py-28">
      <div className="absolute inset-0 soft-grid opacity-20" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4">
        <div className="max-w-3xl">
          <p className="text-base font-black text-sky-300">{eyebrow}</p>
          <h2 className="cool-heading mt-3 text-4xl font-black leading-[1.08] md:text-5xl">
            {title}
          </h2>
        </div>
        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
