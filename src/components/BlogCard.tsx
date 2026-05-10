import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock3 } from "lucide-react";
import type { BlogPost } from "@/data/blog-posts";

export function BlogCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  return (
    <article
      className={
        featured
          ? "group grid overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-slate-900/12 md:grid-cols-[1.1fr_0.9fr]"
          : "group overflow-hidden rounded-[1.5rem] bg-white shadow-xl shadow-slate-900/8 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/14"
      }
    >
      <Link
        href={`/blog/${post.slug}`}
        className={featured ? "relative min-h-[320px] md:order-2" : "relative block aspect-[1.35]"}
        aria-label={post.title}
      >
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes={featured ? "(min-width: 768px) 45vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-blue-950/10 to-transparent" />
        <span className="absolute right-5 top-5 rounded-full bg-white/90 px-4 py-2 text-sm font-black text-blue-950 shadow-lg backdrop-blur">
          {post.category}
        </span>
      </Link>

      <div className={featured ? "flex flex-col justify-center p-8 md:p-10" : "p-6 md:p-7"}>
        <div className="flex flex-wrap items-center gap-3 text-sm font-bold text-slate-500">
          <span>{new Date(post.updated).toLocaleDateString("he-IL")}</span>
          <span className="h-1 w-1 rounded-full bg-red-500" />
          <span className="inline-flex items-center gap-1">
            <Clock3 className="h-4 w-4" aria-hidden="true" />
            {post.readingTime}
          </span>
        </div>
        <h2
          className={
            featured
              ? "mt-5 text-4xl font-black leading-[1.08] text-blue-950 md:text-5xl"
              : "mt-4 text-2xl font-black leading-tight text-blue-950 md:text-3xl"
          }
        >
          <Link href={`/blog/${post.slug}`} className="transition hover:text-red-600">
            {post.title}
          </Link>
        </h2>
        <p className={featured ? "mt-5 text-xl leading-9 text-slate-600" : "mt-4 text-lg leading-8 text-slate-600"}>
          {post.excerpt}
        </p>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-blue-950 px-6 py-3 text-base font-black text-white shadow-xl shadow-blue-950/18 transition hover:-translate-y-0.5 hover:bg-red-600"
        >
          לקריאת המדריך
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
