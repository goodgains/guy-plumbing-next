import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpen, CheckCircle2, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import type { GlossaryEntry } from "@/data/glossary";
import { getRelatedGlossaryEntries } from "@/data/glossary";
import type { BlogPost } from "@/data/blog-posts";
import { getBlogPostBySlug } from "@/data/blog-posts";
import { phoneHref, phoneLabel, whatsappHref } from "@/data/business";
import { getRelatedServices } from "@/data/site-pages";
import { absoluteUrl } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, localBusinessSchema } from "@/lib/schema";
import { Breadcrumbs } from "./Breadcrumbs";
import { FAQ } from "./FAQ";
import { JsonLd } from "./JsonLd";

export function GlossaryArticle({ entry }: { entry: GlossaryEntry }) {
  const relatedServices = getRelatedServices(entry.relatedServiceSlugs);
  const relatedPosts = entry.relatedBlogSlugs
    .map(getBlogPostBySlug)
    .filter((post): post is BlogPost => Boolean(post));
  const relatedTerms = getRelatedGlossaryEntries(entry, 4);

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          faqSchema(entry.faqs),
          breadcrumbSchema([
            { name: "בית", path: "/" },
            { name: "מילון אינסטלציה", path: "/glossary" },
            { name: entry.title, path: `/glossary/${entry.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "DefinedTerm",
            name: entry.title,
            description: entry.description,
            url: absoluteUrl(`/glossary/${entry.slug}`),
            inDefinedTermSet: {
              "@type": "DefinedTermSet",
              name: "מילון אינסטלציה, ביוב ואיתור נזילות",
              url: absoluteUrl("/glossary"),
            },
          },
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "מילון אינסטלציה", href: "/glossary" },
          { name: entry.title, href: `/glossary/${entry.slug}` },
        ]}
      />

      <main>
        <section className="relative isolate overflow-hidden bg-[#020914] py-28 text-white md:py-40">
          <Image
            src={entry.image}
            alt=""
            fill
            sizes="100vw"
            className="scale-[1.04] object-cover object-[58%_42%] opacity-100 brightness-[0.52] contrast-[1.25] saturate-[1.08]"
            priority
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,5,12,0.98)_0%,rgba(2,5,12,0.86)_36%,rgba(2,5,12,0.58)_68%,rgba(2,5,12,0.92)_100%)]" aria-hidden="true" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,9,20,0.48),rgba(2,9,20,0.16)_38%,rgba(2,9,20,0.98)_100%)]" aria-hidden="true" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(239,68,68,0.28),transparent_30%),radial-gradient(circle_at_78%_24%,rgba(255,255,255,0.12),transparent_17%),radial-gradient(circle_at_84%_72%,rgba(14,165,233,0.11),transparent_26%)]" aria-hidden="true" />
          <div className="absolute inset-0 soft-grid opacity-20 mix-blend-screen" aria-hidden="true" />
          <div className="absolute inset-0 cinematic-grain opacity-20 mix-blend-overlay" aria-hidden="true" />
          <div className="absolute inset-0 cinematic-vignette" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#061226] via-[#061226]/80 to-transparent" aria-hidden="true" />

          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[1fr_390px] lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-red-600 px-5 py-2 text-sm font-black text-white shadow-lg shadow-red-950/30">
                  {entry.category}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-blue-100 backdrop-blur">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  מילון אינסטלציה
                </span>
              </div>

              <h1 className="mt-7 max-w-5xl break-words text-5xl font-black leading-[1.04] text-white drop-shadow-[0_12px_36px_rgba(0,0,0,0.8)] md:text-7xl">
                {entry.title}
              </h1>
              <p className="mt-7 max-w-4xl text-2xl leading-10 text-[#e6edf7] drop-shadow-[0_6px_22px_rgba(0,0,0,0.7)]">
                {entry.description}
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href={phoneHref}
                  className="inline-flex min-h-16 items-center justify-center gap-3 rounded-full bg-red-600 px-9 py-4 text-lg font-black text-white shadow-2xl shadow-red-950/30 transition hover:-translate-y-0.5 hover:bg-red-700"
                >
                  <Phone className="h-6 w-6" aria-hidden="true" />
                  {phoneLabel}
                </a>
                <a
                  href={whatsappHref}
                  className="inline-flex min-h-16 items-center justify-center gap-3 rounded-full bg-white/95 px-9 py-4 text-lg font-black text-blue-950 shadow-2xl shadow-blue-950/20 transition hover:bg-white"
                >
                  <MessageCircle className="h-6 w-6" aria-hidden="true" />
                  שלח וואטסאפ
                </a>
              </div>
            </div>

            <aside className="glass-panel rounded-[2rem] p-6">
              <ShieldCheck className="h-9 w-9 text-red-300" aria-hidden="true" />
              <p className="mt-5 text-3xl font-black">הסבר מעשי, לא טקסט ישן</p>
              <p className="mt-4 text-lg leading-8 text-blue-100">{entry.summary}</p>
            </aside>
          </div>
        </section>

        <section className="cinematic-section py-20 text-white md:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[minmax(0,1fr)_360px]">
            <article className="dark-card overflow-hidden rounded-lg">
              <div className="relative aspect-[1.85] overflow-hidden">
                <Image
                  src={entry.image}
                  alt={entry.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 820px, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020914]/70 to-transparent" aria-hidden="true" />
              </div>

              <div className="p-7 md:p-12">
                <div className="rounded-lg border border-white/10 bg-white/[0.08] p-7 shadow-2xl shadow-black/20">
                  <h2 className="text-3xl font-black">בקצרה</h2>
                  <p className="mt-4 text-xl leading-9 text-blue-100">{entry.summary}</p>
                </div>

                <div className="mt-12 space-y-12">
                  {entry.sections.map((section) => (
                    <section key={section.title} className="border-t border-white/10 pt-10 first:border-t-0 first:pt-0">
                      <h2 className="text-4xl font-black leading-[1.1] text-white md:text-5xl">{section.title}</h2>
                      <p className="mt-5 text-xl leading-9 text-blue-100">{section.body}</p>
                      {section.bullets ? (
                        <ul className="mt-7 grid gap-4 sm:grid-cols-3">
                          {section.bullets.map((bullet) => (
                            <li key={bullet} className="rounded-lg border border-white/10 bg-white/[0.06] p-5 text-base font-bold leading-7 text-blue-50">
                              <CheckCircle2 className="mb-3 h-6 w-6 text-red-300" aria-hidden="true" />
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </section>
                  ))}
                </div>
              </div>
            </article>

            <aside className="space-y-6 lg:sticky lg:top-28 lg:h-fit">
              {relatedServices.length ? (
                <div className="dark-card rounded-lg p-6">
                  <h2 className="text-2xl font-black text-white">שירותים קשורים</h2>
                  <div className="mt-5 grid gap-3">
                    {relatedServices.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/${service.slug}`}
                        className="group flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.07] px-5 py-4 text-base font-black text-blue-50 transition hover:bg-red-600 hover:text-white"
                      >
                        <span>{service.shortTitle}</span>
                        <ArrowLeft className="h-5 w-5 transition group-hover:-translate-x-1" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              {relatedPosts.length ? (
                <div className="dark-card rounded-lg p-6">
                  <h2 className="text-2xl font-black text-white">מדריכים קשורים</h2>
                  <div className="mt-5 grid gap-3">
                    {relatedPosts.map((post) => (
                      <Link
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        className="group rounded-lg border border-white/10 bg-white/[0.07] px-5 py-4 text-base font-black leading-7 text-blue-50 transition hover:border-red-400/40 hover:bg-white/[0.1]"
                      >
                        {post.title}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="rounded-lg bg-red-600 p-6 text-white shadow-2xl shadow-red-950/30">
                <p className="text-base font-black text-red-100">תקלה פעילה?</p>
                <h2 className="mt-2 text-3xl font-black">זמינים 24/6</h2>
                <p className="mt-4 text-base leading-7 text-red-50">
                  שלחו תמונה או סרטון קצר ונכוון אתכם לפי סוג התקלה והאזור.
                </p>
                <a
                  href={phoneHref}
                  className="mt-6 inline-flex w-full min-h-14 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-base font-black text-blue-950 transition hover:bg-blue-50"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {phoneLabel}
                </a>
              </div>
            </aside>
          </div>
        </section>

        <FAQ items={entry.faqs} />

        {relatedTerms.length ? (
          <section className="relative overflow-hidden bg-[#020914] py-20 text-white md:py-28">
            <div className="absolute inset-0 soft-grid opacity-15" aria-hidden="true" />
            <div className="relative mx-auto max-w-7xl px-4">
              <p className="text-base font-black text-red-300">עוד במילון</p>
              <h2 className="mt-3 text-4xl font-black md:text-5xl">מונחים קשורים שכדאי להכיר</h2>
              <div className="mt-10 grid gap-4 md:grid-cols-4">
                {relatedTerms.map((term) => (
                  <Link
                    key={term.slug}
                    href={`/glossary/${term.slug}`}
                    className="group rounded-lg border border-white/10 bg-white/[0.055] p-5 text-lg font-black text-blue-50 transition hover:border-red-400/40 hover:bg-white/[0.09]"
                  >
                    <span className="flex items-center justify-between gap-4">
                      {term.title}
                      <ArrowLeft className="h-4 w-4 shrink-0 text-red-300 transition group-hover:-translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
    </>
  );
}
