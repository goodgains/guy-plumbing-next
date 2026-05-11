import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpen, SearchCheck, ShieldCheck } from "lucide-react";
import { glossaryEntries, getGlossaryEntriesByCategory, type GlossaryEntry } from "@/data/glossary";

const categories: GlossaryEntry["category"][] = [
  "איתור נזילות",
  "ביוב וניקוז",
  "אינסטלציה",
  "דודים ומים חמים",
  "כלים וחלקים",
];

const featured = ["בדיקת-לחץ", "בלון-לחץ", "ביובית", "מצלמת-ביוב", "לחץ-מים", "סודה-קאוסטית"]
  .map((slug) => glossaryEntries.find((entry) => entry.slug === slug))
  .filter(Boolean) as GlossaryEntry[];

export function GlossaryIndex() {
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-[#020914] py-28 text-white md:py-40">
        <Image
          src="/images/cinematic/work-gallery-collage.png"
          alt=""
          fill
          sizes="100vw"
          className="scale-[1.04] object-cover opacity-95 brightness-[0.48] contrast-[1.28] saturate-[1.1]"
          priority
          aria-hidden="true"
        />
        <div className="absolute inset-0 inner-hero-atmosphere" aria-hidden="true" />
        <div className="absolute inset-0 inner-hero-glow" aria-hidden="true" />
        <div className="absolute inset-0 soft-grid opacity-22 mix-blend-screen" aria-hidden="true" />
        <div className="absolute inset-0 cinematic-grain opacity-25 mix-blend-overlay" aria-hidden="true" />
        <div className="absolute inset-0 inner-hero-vignette" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-[24rem] inner-hero-bottom-fade" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 h-44 inner-hero-top-fade" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[1fr_420px] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-600/15 px-5 py-2 text-sm font-black text-red-100 backdrop-blur">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              ידע מקצועי מהאתר הישן, מסודר מחדש
            </p>
            <h1 className="mt-7 max-w-5xl text-5xl font-black leading-[1.05] text-white drop-shadow-[0_14px_40px_rgba(0,0,0,0.82)] md:text-7xl">
              מילון אינסטלציה, ביוב ואיתור נזילות
            </h1>
            <p className="mt-7 max-w-4xl text-2xl leading-10 text-blue-100">
              הסברים מקצועיים למונחים, תקלות ושיטות עבודה בתחום האינסטלציה והביוב. התוכן שומר על כוונת החיפוש מהאתר הישן, אבל מוצג בצורה נקייה, מודרנית וברורה.
            </p>
          </div>

          <aside className="glass-panel rounded-[2rem] p-6">
            <SearchCheck className="h-10 w-10 text-red-300" aria-hidden="true" />
            <h2 className="mt-5 text-3xl font-black">לא רק מילים, אלא אבחון נכון</h2>
            <p className="mt-4 text-lg leading-8 text-blue-100">
              כל ערך מחובר לשירותים ולמדריכים רלוונטיים, כדי לעזור להבין מה הבעיה ומתי צריך אינסטלטור, ביובית, צילום קו או איתור נזילה.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-3xl font-black text-white">{glossaryEntries.length}</p>
                <p className="text-sm font-bold text-blue-100">ערכי ידע משומרים</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-3xl font-black text-white">301</p>
                <p className="text-sm font-bold text-blue-100">שמירה על URL ישן</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="cinematic-section py-20 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-base font-black text-red-300">ערכים מרכזיים</p>
              <h2 className="mt-3 text-4xl font-black md:text-5xl">התוכן שהכי חשוב לשמר</h2>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((entry) => (
              <Link
                key={entry.slug}
                href={`/glossary/${entry.slug}`}
                className="group dark-card overflow-hidden rounded-lg transition hover:-translate-y-1 hover:border-red-400/40"
              >
                <div className="relative aspect-[1.25] overflow-hidden">
                  <Image
                    src={entry.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover brightness-[0.78] transition duration-500 group-hover:scale-105"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020914] via-[#020914]/35 to-transparent" aria-hidden="true" />
                  <span className="absolute right-4 top-4 rounded-full bg-red-600 px-4 py-2 text-xs font-black text-white">
                    {entry.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-black text-white">{entry.title}</h3>
                  <p className="mt-3 line-clamp-3 text-base leading-7 text-blue-100">{entry.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-red-200">
                    קרא הסבר מקצועי
                    <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#020914] py-20 text-white md:py-28">
        <div className="absolute inset-0 soft-grid opacity-15" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4">
          {categories.map((category) => {
            const entries = getGlossaryEntriesByCategory(category);

            return (
              <div key={category} className="border-t border-white/10 py-12 first:border-t-0 first:pt-0">
                <div className="grid gap-7 lg:grid-cols-[280px_1fr]">
                  <div>
                    <p className="text-sm font-black text-red-300">קטגוריה</p>
                    <h2 className="mt-2 text-3xl font-black">{category}</h2>
                    <p className="mt-4 text-base leading-7 text-blue-100">
                      מונחים ישנים מהאתר הישן, עם הסבר נקי וקישורים לשירותים הרלוונטיים.
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {entries.map((entry) => (
                      <Link
                        key={entry.slug}
                        href={`/glossary/${entry.slug}`}
                        className="group rounded-lg border border-white/10 bg-white/[0.055] px-5 py-4 text-base font-black text-blue-50 transition hover:border-red-400/40 hover:bg-white/[0.09]"
                      >
                        <span className="flex items-center justify-between gap-4">
                          {entry.title}
                          <ArrowLeft className="h-4 w-4 shrink-0 text-red-300 transition group-hover:-translate-x-1" aria-hidden="true" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="cinematic-section py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-4">
          <div className="dark-card grid gap-8 rounded-lg p-8 md:p-12 lg:grid-cols-[1fr_360px] lg:items-center">
            <div>
              <ShieldCheck className="h-10 w-10 text-red-300" aria-hidden="true" />
              <h2 className="mt-5 text-4xl font-black md:text-5xl">תקלה פעילה? המילון עוזר להבין, אבל השירות פותר.</h2>
              <p className="mt-5 text-xl leading-9 text-blue-100">
                אם יש הצפה, ריח ביוב, ירידת לחץ, שעון מים מסתובב או רטיבות מתקדמת - אל תחכו שהנזק יגדל. שלחו תמונה ונכוון אתכם לפתרון המתאים.
              </p>
            </div>
            <Link
              href="/צור-קשר"
              className="inline-flex min-h-16 items-center justify-center rounded-lg bg-red-600 px-8 py-4 text-lg font-black text-white shadow-2xl shadow-red-950/25 transition hover:-translate-y-0.5 hover:bg-red-700"
            >
              קבל הכוונה מקצועית
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
