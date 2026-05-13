"use client";

import Image from "next/image";
import Link from "next/link";
import { BookOpenCheck, FileText, Filter, Wrench } from "lucide-react";
import { useMemo, useState } from "react";
import { blogPosts } from "@/data/blog-posts";
import { BlogCard } from "./BlogCard";

const categories = Array.from(new Set(blogPosts.map((post) => post.category)));
type BlogFilter = "הכל" | string;

export function BlogIndex() {
  const [selectedCategory, setSelectedCategory] = useState<BlogFilter>("הכל");
  const filteredPosts = useMemo(() => {
    if (selectedCategory === "הכל") {
      return blogPosts;
    }

    return blogPosts.filter((post) => post.category === selectedCategory);
  }, [selectedCategory]);
  const [featured, ...posts] = filteredPosts;

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-[#020914] py-28 text-white md:py-40">
        <Image
          src="/images/cinematic/sewer-van-rain-wide.png"
          alt=""
          fill
          sizes="100vw"
          className="scale-[1.06] object-cover object-[60%_48%] opacity-100 brightness-[0.54] contrast-[1.3] saturate-[1.15]"
          priority
          aria-hidden="true"
        />
        <div className="absolute inset-0 inner-hero-atmosphere" aria-hidden="true" />
        <div className="absolute inset-0 inner-hero-glow" aria-hidden="true" />
        <div className="absolute inset-0 soft-grid opacity-24 mix-blend-screen" aria-hidden="true" />
        <div className="absolute inset-0 cinematic-grain opacity-20 mix-blend-overlay" aria-hidden="true" />
        <div className="absolute inset-0 inner-hero-vignette" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-[24rem] inner-hero-bottom-fade" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 h-44 inner-hero-top-fade" aria-hidden="true" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[1fr_0.72fr] lg:items-end">
          <div>
            <p className="text-lg font-black text-red-300">מדריכי אינסטלציה וביובית</p>
            <h1 className="mt-5 max-w-4xl break-words text-4xl font-black leading-[1.06] tracking-normal text-white drop-shadow-[0_10px_34px_rgba(0,0,0,0.78)] [text-wrap:balance] sm:text-5xl md:text-7xl md:leading-[0.98]">
              מאמרים מקצועיים מלאים לפני שמזמינים שירות.
            </h1>
            <p className="mt-7 max-w-3xl text-2xl leading-10 text-[#e6ded2] drop-shadow-[0_6px_22px_rgba(0,0,0,0.7)]">
              כל המדריכים החשובים רוכזו במבנה חדש ונקי: סתימות, ריחות ביוב, נזילות, דודי שמש, לחץ מים, בדיקות מקצועיות ותקלות שחוזרות שוב ושוב. המידע נשאר עמוק ומעשי, רק מוצג בצורה מודרנית ונוחה יותר לקריאה.
            </p>
            <div className="mt-9 flex flex-wrap gap-3" aria-label="סינון מאמרים לפי נושא">
              {["הכל", ...categories].map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-5 py-3 text-base font-black backdrop-blur transition ${
                    selectedCategory === category
                      ? "border-red-500 bg-red-600 text-white shadow-xl shadow-red-950/25"
                      : "border-white/20 bg-white/10 text-white hover:border-sky-200/35 hover:bg-white/15"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[2rem] p-6">
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {[
                { icon: BookOpenCheck, label: "מדריכים מקצועיים", value: `${blogPosts.length}` },
                { icon: FileText, label: "תוכן מלא, לא תקצירים", value: "עמוק" },
                { icon: Filter, label: "סינון מהיר לפי נושא", value: `${categories.length} נושאים` },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.label} className="rounded-[1.35rem] bg-white/10 p-5">
                    <Icon className="h-7 w-7 text-red-300" aria-hidden="true" />
                    <p className="mt-4 text-4xl font-black">{item.value}</p>
                    <p className="mt-1 text-base font-bold text-blue-100">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="cinematic-section py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex flex-col gap-4 text-white md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-base font-black text-red-300">
                {selectedCategory === "הכל" ? "כל המדריכים" : selectedCategory}
              </p>
              <h2 className="cool-heading mt-2 text-4xl font-black leading-tight md:text-5xl">
                {filteredPosts.length} מאמרים זמינים לקריאה
              </h2>
            </div>
            {selectedCategory !== "הכל" ? (
              <button
                type="button"
                onClick={() => setSelectedCategory("הכל")}
                className="w-fit rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-black text-blue-100 transition hover:bg-white/10 hover:text-white"
              >
                הצג את כל המאמרים
              </button>
            ) : null}
          </div>

          {featured ? <BlogCard post={featured} featured /> : null}
        </div>
      </section>

      {posts.length ? (
      <section className="cinematic-section py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-7 lg:grid-cols-3">
            {posts.map((post) => (
              <div key={post.slug}>
                <BlogCard post={post} />
              </div>
            ))}
          </div>
        </div>
      </section>
      ) : null}

      <section className="relative overflow-hidden bg-[#061226] py-20 text-white md:py-28">
        <Image
          src="/images/cinematic/sewer-van-rain-close.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(239,68,68,0.25),transparent_32%)]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="inline-flex h-24 w-24 items-center justify-center rounded-[1.6rem] bg-red-600 shadow-2xl shadow-red-950/30">
            <Wrench className="h-11 w-11" aria-hidden="true" />
          </div>
          <div>
            <p className="text-lg font-black text-red-300">צריך פתרון עכשיו?</p>
            <h2 className="mt-4 text-5xl font-black leading-[1.05] md:text-6xl">
              מדריך זה טוב. הצפה פעילה דורשת שיחה.
            </h2>
            <p className="mt-6 max-w-3xl text-xl leading-9 text-blue-100">
              אם יש מים פעילים, ריח ביוב חריף, סתימה שחוזרת או חשד לנזילה סמויה, עדיף לקבל הכוונה לפי המקרה בשטח.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/צור-קשר"
                className="inline-flex min-h-16 items-center justify-center rounded-full bg-red-600 px-9 py-4 text-lg font-black text-white shadow-2xl shadow-red-950/30 transition hover:-translate-y-0.5 hover:bg-red-700"
              >
                קבל הצעת מחיר
              </Link>
              <Link
                href="/פתיחת-סתימות"
                className="inline-flex min-h-16 items-center justify-center rounded-full bg-white px-9 py-4 text-lg font-black text-blue-950 transition hover:bg-blue-50"
              >
                לשירותי פתיחת סתימות
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
