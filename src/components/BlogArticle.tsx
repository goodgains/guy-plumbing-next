import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays, CheckCircle2, Clock3, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import type { BlogPost } from "@/data/blog-posts";
import { getRelatedBlogPosts } from "@/data/blog-posts";
import { phoneHref, phoneLabel, whatsappHref } from "@/data/business";
import { getRelatedServices } from "@/data/site-pages";
import { articleSchema, breadcrumbSchema, faqSchema, localBusinessSchema } from "@/lib/schema";
import { Breadcrumbs } from "./Breadcrumbs";
import { CTASection } from "./CTASection";
import { FAQ } from "./FAQ";
import { JsonLd } from "./JsonLd";
import { RelatedArticles } from "./RelatedArticles";
import { RelatedVideos } from "./RelatedVideos";

export function BlogArticle({ post }: { post: BlogPost }) {
  const relatedServices = getRelatedServices(post.relatedServiceSlugs);
  const relatedPosts = getRelatedBlogPosts(post, 3);

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          articleSchema(post),
          faqSchema(post.faqs),
          breadcrumbSchema([
            { name: "בית", path: "/" },
            { name: "בלוג", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />
      <Breadcrumbs
        items={[
          { name: "בלוג", href: "/blog" },
          { name: post.title, href: `/blog/${post.slug}` },
        ]}
      />

      <main>
        <section className="relative isolate overflow-hidden bg-[#020914] py-28 text-white md:py-40">
          <Image
            src={post.image}
            alt=""
            fill
            sizes="100vw"
            className="scale-[1.06] object-cover object-[58%_42%] opacity-100 brightness-[0.54] contrast-[1.3] saturate-[1.15]"
            priority
            aria-hidden="true"
          />
          <div className="absolute inset-0 inner-hero-atmosphere" aria-hidden="true" />
          <div className="absolute inset-0 inner-hero-glow" aria-hidden="true" />
          <div className="absolute inset-0 soft-grid opacity-22 mix-blend-screen" aria-hidden="true" />
          <div className="absolute inset-0 cinematic-grain opacity-20 mix-blend-overlay" aria-hidden="true" />
          <div className="absolute inset-0 inner-hero-vignette" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 h-[24rem] inner-hero-bottom-fade" aria-hidden="true" />
          <div className="absolute inset-x-0 top-0 h-44 inner-hero-top-fade" aria-hidden="true" />

          <div className="relative mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[1fr_380px] lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-red-600 px-5 py-2 text-sm font-black text-white shadow-lg shadow-red-950/30">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-blue-100 backdrop-blur">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  עודכן {new Date(post.updated).toLocaleDateString("he-IL")}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-blue-100 backdrop-blur">
                  <Clock3 className="h-4 w-4" aria-hidden="true" />
                  {post.readingTime}
                </span>
              </div>

              <h1 className="mt-7 max-w-5xl break-words text-4xl font-black leading-[1.07] tracking-normal text-white drop-shadow-[0_10px_34px_rgba(0,0,0,0.78)] [text-wrap:balance] sm:text-5xl md:text-7xl md:leading-[1.02]">
                {post.title}
              </h1>
              <p className="mt-7 max-w-4xl text-2xl leading-10 text-[#e6ded2] drop-shadow-[0_6px_22px_rgba(0,0,0,0.7)]">
                {post.excerpt}
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href={phoneHref}
                  className="inline-flex min-h-16 items-center justify-center gap-3 rounded-full bg-red-600 px-9 py-4 text-lg font-black text-white shadow-2xl shadow-red-950/30 transition hover:-translate-y-0.5 hover:bg-red-700"
                >
                  <Phone className="h-6 w-6" aria-hidden="true" />
                  חייג עכשיו לשירות מהיר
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
              <ShieldCheck className="cool-icon h-9 w-9" aria-hidden="true" />
              <p className="cool-heading mt-5 text-3xl font-black">שירות מקצועי, לא ניחושים</p>
              <p className="mt-4 text-lg leading-8 text-blue-100">
                המדריך נותן כיוון, אבל תקלה פעילה דורשת אבחון לפי הבית, הצנרת והגישה בשטח.
              </p>
              <div className="mt-6 grid gap-3">
                {post.takeaways.slice(0, 3).map((item) => (
                  <div key={item} className="cool-bullet rounded-2xl border p-4 text-base font-bold leading-7 text-blue-50">
                    {item}
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section className="cinematic-section py-20 text-white md:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[minmax(0,1fr)_360px]">
            <article className="dark-card overflow-hidden rounded-lg">
              <div className="relative aspect-[1.75] overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 820px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="p-7 md:p-12">
                <p className="text-2xl leading-10 text-[#dbeafe] md:text-3xl md:leading-[1.55]">
                  {post.description}
                </p>

                <div className="cool-panel mt-10 rounded-lg p-7 text-white">
                  <h2 className="cool-heading text-3xl font-black">מה חשוב לקחת מהמאמר</h2>
                  <ul className="mt-6 grid gap-4">
                    {post.takeaways.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-lg leading-8 text-blue-50">
                        <CheckCircle2 className="cool-icon mt-1 h-6 w-6 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-12 space-y-12">
                  {post.sections.map((section) => (
                    <section key={section.title} className="cool-divider border-t pt-10 first:border-t-0 first:pt-0">
                      <h2 className="cool-heading text-4xl font-black leading-[1.1] md:text-5xl">
                        {section.title}
                      </h2>
                      <p className="mt-5 text-xl leading-9 text-blue-100">{section.body}</p>
                      {section.bullets ? (
                        <ul className="mt-7 grid gap-4 sm:grid-cols-3">
                          {section.bullets.map((bullet) => (
                            <li key={bullet} className="cool-bullet rounded-lg border p-5 text-base font-bold leading-7 text-blue-50">
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {section.subsections ? (
                        <div className="mt-8 grid gap-5">
                          {section.subsections.map((subsection) => (
                            <div key={subsection.title} className="rounded-lg border border-sky-200/15 bg-sky-300/[0.06] p-6">
                              <h3 className="cool-subheading text-2xl font-black leading-tight">
                                {subsection.title}
                              </h3>
                              <p className="mt-4 text-lg leading-8 text-blue-100">{subsection.body}</p>
                              {subsection.bullets ? (
                                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                                  {subsection.bullets.map((bullet) => (
                                    <li key={bullet} className="rounded-lg bg-white/[0.06] px-4 py-3 text-base font-bold leading-7 text-blue-50">
                                      {bullet}
                                    </li>
                                  ))}
                                </ul>
                              ) : null}
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </section>
                  ))}
                </div>
              </div>
            </article>

            <aside className="space-y-6 lg:sticky lg:top-28 lg:h-fit">
              <div className="dark-card rounded-lg p-6">
                <h2 className="cool-subheading text-2xl font-black">שירותים קשורים</h2>
                <div className="mt-5 grid gap-3">
                  {relatedServices.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/${service.slug}`}
                      className="group flex items-center justify-between gap-4 rounded-lg border border-sky-200/15 bg-white/[0.07] px-5 py-4 text-base font-black text-blue-50 transition hover:border-sky-300/35 hover:bg-sky-300/10 hover:text-white"
                    >
                      <span>{service.shortTitle}</span>
                      <ArrowLeft className="h-5 w-5 transition group-hover:-translate-x-1" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-lg bg-red-600 p-6 text-white shadow-2xl shadow-red-950/30">
                <p className="text-base font-black text-red-100">תקלה פעילה?</p>
                <h2 className="mt-2 text-3xl font-black">זמינים 24/6</h2>
                <p className="mt-4 text-base leading-7 text-red-50">
                  שלחו תמונה או סרטון, ונכוון אתכם לפי סוג התקלה והאזור.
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

        <RelatedVideos
          blogSlug={post.slug}
          serviceSlugs={post.relatedServiceSlugs}
          title="סרטונים שיעזרו להבין את התקלה"
          description="בחרנו סרטונים רלוונטיים למאמר הזה מתוך עבודות אמיתיות: אבחון, פתיחה, צילום ותיקון לפי סוג התקלה."
        />
        <CTASection
          title="רוצים להבין מה נכון לתקלה שלכם?"
          text="חייגו או שלחו וואטסאפ עם תמונה קצרה. תקבלו הכוונה ברורה לפני שמתחילים עבודה."
        />
        <FAQ items={post.faqs} />
        <RelatedArticles posts={relatedPosts} title="עוד מדריכים שיעזרו להבין את התקלה" />
      </main>
    </>
  );
}
