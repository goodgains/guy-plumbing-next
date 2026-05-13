import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getBlogPostsForServices } from "@/data/blog-posts";
import type { SitePage } from "@/data/site-pages";
import { getRelatedServices } from "@/data/site-pages";
import { breadcrumbSchema, faqSchema, localBusinessSchema, serviceSchema } from "@/lib/schema";
import { CityGrid } from "./CityGrid";
import { CTASection } from "./CTASection";
import { FAQ } from "./FAQ";
import { Hero } from "./Hero";
import { JsonLd } from "./JsonLd";
import { RelatedArticles } from "./RelatedArticles";
import { RelatedVideos } from "./RelatedVideos";
import { Reviews } from "./Reviews";
import { ServiceGrid } from "./ServiceGrid";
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
      <Hero
        compact
        eyebrow={page.eyebrow}
        title={page.heroTitle}
        subtitle={page.heroSubtitle}
        image={page.image}
        imageAlt={page.imageAlt}
        primaryLabel="חייג עכשיו לשירות מהיר"
        breadcrumbs={breadcrumbs}
      />
      <main>
        <section className="cinematic-section relative overflow-hidden py-24 text-white md:py-36">
          <div className="absolute inset-0 soft-grid opacity-25" aria-hidden="true" />
          <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#061226] to-transparent" aria-hidden="true" />
          <div className="absolute -right-24 top-20 h-96 w-96 rounded-full bg-red-600/10 blur-3xl" aria-hidden="true" />
          <div className="absolute -left-24 bottom-20 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" aria-hidden="true" />
          <div className="mx-auto grid max-w-7xl gap-16 px-4 lg:grid-cols-[1fr_360px]">
            <div className="space-y-20">
              {page.sections.map((section) => (
                <section key={section.title} className="dark-card relative overflow-hidden rounded-lg p-8 md:p-10">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-red-500/70 to-transparent" aria-hidden="true" />
                  <h2 className="cool-heading max-w-4xl text-4xl font-black leading-[1.1] md:text-5xl">
                    {section.title}
                  </h2>
                  <p className="mt-6 max-w-4xl text-xl leading-9 text-blue-100">{section.body}</p>
                  {section.bullets ? (
                    <ul className="mt-9 grid gap-x-10 gap-y-5 sm:grid-cols-2">
                      {section.bullets.map((item) => (
                        <li key={item} className="cool-bullet rounded-lg border p-5 text-lg leading-8 text-blue-50 shadow-xl shadow-black/10">
                          <CheckCircle2 className="cool-icon mt-1 h-6 w-6 shrink-0" aria-hidden="true" />
                          <span className="mt-3 block">{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>

            <aside className="dark-card h-fit overflow-hidden rounded-lg p-5 text-white">
              <div className="relative mb-6 aspect-[4/5] overflow-hidden rounded-lg">
                <Image
                  src={page.image}
                  alt=""
                  fill
                  sizes="360px"
                  className="object-cover brightness-[0.72] contrast-[1.14] saturate-[1.08]"
                  aria-hidden="true"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061226] via-[#061226]/10 to-transparent" aria-hidden="true" />
              </div>
              <h2 className="cool-subheading text-2xl font-black">שירותים קשורים</h2>
              <div className="mt-6 grid gap-3">
                {relatedServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/${service.slug}`}
                    className="rounded-lg border border-white/10 bg-white/[0.08] px-5 py-4 text-base font-black text-blue-50 shadow-sm transition hover:bg-red-600 hover:text-white"
                  >
                    {service.shortTitle}
                  </Link>
                ))}
              </div>
              <div className="mt-8 rounded-lg bg-red-600 p-6 text-white shadow-2xl shadow-red-950/30">
                <p className="text-base font-black text-red-200">מקרה דחוף?</p>
                <p className="mt-3 text-base leading-7 text-blue-50">
                  התקשרו או שלחו וואטסאפ כדי לקבל הכוונה מהירה לפי סוג התקלה.
                </p>
              </div>
            </aside>
          </div>
        </section>
        <WorkProofGallery serviceSlugs={workProofSlugs} />
        <RelatedVideos
          serviceSlugs={workProofSlugs}
          title="וידאו מהשטח לשירות הזה"
          description="סרטונים קצרים מעבודות אמיתיות שממחישים את האבחון, הציוד והגישה המקצועית לפי סוג התקלה."
        />
        {page.slug === "אזורי-שירות" ? <CityGrid /> : null}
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
