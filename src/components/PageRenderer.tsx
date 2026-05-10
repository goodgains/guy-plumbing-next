import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { getBlogPostsForServices } from "@/data/blog-posts";
import type { SitePage } from "@/data/site-pages";
import { getRelatedServices } from "@/data/site-pages";
import { breadcrumbSchema, faqSchema, localBusinessSchema, serviceSchema } from "@/lib/schema";
import { Breadcrumbs } from "./Breadcrumbs";
import { CTASection } from "./CTASection";
import { FAQ } from "./FAQ";
import { Hero } from "./Hero";
import { JsonLd } from "./JsonLd";
import { RelatedArticles } from "./RelatedArticles";
import { Reviews } from "./Reviews";
import { ServiceGrid } from "./ServiceGrid";
import { TrustBadges } from "./TrustBadges";
import { WorkProofGallery } from "./WorkProofGallery";

export function PageRenderer({ page }: { page: SitePage }) {
  const relatedServices = getRelatedServices(page.relatedServiceSlugs);
  const relatedArticles = getBlogPostsForServices(page.relatedServiceSlugs, 3);
  const breadcrumbs = [{ name: page.title, href: `/${page.slug}` }];
  const workProofSlugs = [page.slug, ...page.relatedServiceSlugs];

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          serviceSchema(page),
          faqSchema(page.faqs),
          breadcrumbSchema([
            { name: "בית", path: "/" },
            { name: page.title, path: `/${page.slug}` },
          ]),
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />
      <Hero
        compact
        eyebrow={page.eyebrow}
        title={page.heroTitle}
        subtitle={page.heroSubtitle}
        image={page.image}
        imageAlt={page.imageAlt}
        primaryLabel="חייג עכשיו לשירות מהיר"
      />
      <TrustBadges />
      <main>
        <section className="relative overflow-hidden bg-[#eef3f8] py-24 md:py-36">
          <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-white to-transparent" aria-hidden="true" />
          <div className="mx-auto grid max-w-7xl gap-16 px-4 lg:grid-cols-[1fr_360px]">
            <div className="space-y-20">
              {page.sections.map((section) => (
                <section key={section.title} className="relative rounded-lg bg-white/85 p-8 shadow-xl shadow-slate-300/30 backdrop-blur md:p-10">
                  <h2 className="max-w-4xl text-4xl font-black leading-[1.1] text-blue-950 md:text-5xl">
                    {section.title}
                  </h2>
                  <p className="mt-6 max-w-4xl text-xl leading-9 text-slate-600">{section.body}</p>
                  {section.bullets ? (
                    <ul className="mt-9 grid gap-x-10 gap-y-5 sm:grid-cols-2">
                      {section.bullets.map((item) => (
                        <li key={item} className="rounded-lg bg-slate-50 p-5 text-lg leading-8 text-slate-700 shadow-sm">
                          <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
                          <span className="mt-3 block">{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>

            <aside className="h-fit rounded-lg bg-blue-950/95 p-7 text-white shadow-2xl shadow-blue-950/20 backdrop-blur">
              <h2 className="text-2xl font-black text-white">שירותים קשורים</h2>
              <div className="mt-6 grid gap-3">
                {relatedServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/${service.slug}`}
                    className="rounded-lg bg-white/95 px-5 py-4 text-base font-black text-blue-950 shadow-sm transition hover:bg-red-600 hover:text-white"
                  >
                    {service.shortTitle}
                  </Link>
                ))}
              </div>
              <div className="mt-8 rounded-lg bg-red-600 p-6 text-white shadow-2xl shadow-red-950/20">
                <p className="text-base font-black text-red-200">מקרה דחוף?</p>
                <p className="mt-3 text-base leading-7 text-blue-50">
                  התקשרו או שלחו וואטסאפ כדי לקבל הכוונה מהירה לפי סוג התקלה.
                </p>
              </div>
            </aside>
          </div>
        </section>
        <WorkProofGallery serviceSlugs={workProofSlugs} />
        <CTASection title={page.ctaTitle} text={page.ctaText} />
        <ServiceGrid compact slugs={page.relatedServiceSlugs} />
        <RelatedArticles
          posts={relatedArticles}
          title="מדריכים מקצועיים שקשורים לשירות הזה"
          eyebrow="עוד מידע לפני שמזמינים"
        />
        <Reviews />
        <FAQ items={page.faqs} />
      </main>
    </>
  );
}
