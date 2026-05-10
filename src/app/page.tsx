import { HomeSections, homeFaq } from "@/components/HomeSections";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, localBusinessSchema, serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { getPageBySlug } from "@/data/site-pages";

export const metadata = buildMetadata({
  title: "אינסטלטור וביובית 24/7 | שירות מהיר ומקצועי",
  description:
    "גיא אינסטלציה וביובית מספקים שירות 24/7 לפתיחת סתימות, שאיבות ביוב, איתור נזילות, צילום קווי ביוב ושאיבת הצפות.",
  path: "/",
  image: "/images/field/sewer-jetting-van.jpeg",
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
