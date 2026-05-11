import { HomeSections, homeFaq } from "@/components/HomeSections";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, localBusinessSchema, serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { getPageBySlug } from "@/data/site-pages";

export const metadata = buildMetadata({
  title: "גיא האינסטלטור ושירותי ביובית 24/6 | שירות מהיר ומקצועי",
  description:
    "גיא האינסטלטור ושירותי ביובית מספקים שירות 24/6 לפתיחת סתימות, שאיבות ביוב, איתור נזילות, צילום קווי ביוב ושאיבת הצפות.",
  path: "/",
  image: "/images/cinematic/sewer-van-rain-wide.png",
});

export default function Home() {
  const plumberPage = getPageBySlug("אינסטלטור");
  const sewerPage = getPageBySlug("ביובית");

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          plumberPage ? serviceSchema(plumberPage) : {},
          sewerPage ? serviceSchema(sewerPage) : {},
          faqSchema(homeFaq),
        ]}
      />
      <main>
        <HomeSections />
      </main>
    </>
  );
}
