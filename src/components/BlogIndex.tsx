import Image from "next/image";
import Link from "next/link";
import { BookOpenCheck, Clock3, ShieldCheck, Wrench } from "lucide-react";
import { blogPosts } from "@/data/blog-posts";
import { BlogCard } from "./BlogCard";

const categories = Array.from(new Set(blogPosts.map((post) => post.category)));

export function BlogIndex() {
  const [featured, ...posts] = blogPosts;

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-[#020914] py-28 text-white md:py-40">
        <Image
          src="/images/cinematic/sewer-van-rain-wide.png"
          alt=""
          fill
          sizes="100vw"
          className="scale-[1.04] object-cover object-[60%_48%] opacity-100 brightness-[0.58] contrast-[1.22] saturate-[1.12]"
          priority
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,5,12,0.98)_0%,rgba(2,5,12,0.9)_30%,rgba(2,5,12,0.52)_58%,rgba(2,5,12,0.86)_100%)]" aria-hidden="true" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,9,20,0.42),rgba(2,9,20,0.14)_38%,rgba(2,9,20,0.96)_100%)]" aria-hidden="true" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(239,68,68,0.28),transparent_32%),radial-gradient(circle_at_76%_18%,rgba(255,255,255,0.14),transparent_18%),radial-gradient(circle_at_78%_70%,rgba(14,165,233,0.1),transparent_26%)]" aria-hidden="true" />
        <div className="absolute inset-0 soft-grid opacity-24 mix-blend-screen" aria-hidden="true" />
        <div className="absolute inset-0 cinematic-grain opacity-20 mix-blend-overlay" aria-hidden="true" />
        <div className="absolute inset-0 cinematic-vignette" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#061226] via-[#061226]/80 to-transparent" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#020914] via-[#020914]/50 to-transparent" aria-hidden="true" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[1fr_0.72fr] lg:items-end">
          <div>
            <p className="text-lg font-black text-red-300">מדריכי אינסטלציה וביובית</p>
            <h1 className="mt-5 max-w-4xl break-words text-4xl font-black leading-[1.06] tracking-normal text-white drop-shadow-[0_10px_34px_rgba(0,0,0,0.78)] [text-wrap:balance] sm:text-5xl md:text-7xl md:leading-[0.98]">
              ידע מקצועי קצר, ברור ושימושי לפני שמזמינים שירות.
            </h1>
            <p className="mt-7 max-w-3xl text-2xl leading-10 text-[#e6ded2] drop-shadow-[0_6px_22px_rgba(0,0,0,0.7)]">
              מדריכים על סתימות, ריחות ביוב, נזילות, דודי שמש, לחץ מים ותקלות שחוזרות שוב ושוב. כתיבה פשוטה שעוזרת להבין מה אפשר לבדוק לבד ומתי כדאי לקרוא לאיש מקצוע.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              {categories.slice(0, 7).map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-white/20 bg-white/10 px-5 py-3 text-base font-black text-white backdrop-blur"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-[2rem] p-6">
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {[
                { icon: BookOpenCheck, label: "מדריכים מקצועיים", value: `${blogPosts.length}` },
                { icon: ShieldCheck, label: "בדיקה לפני עבודה", value: "מסודר" },
                { icon: Clock3, label: "זמינות חירום", value: "24/6" },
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
          <BlogCard post={featured} featured />
        </div>
      </section>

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
