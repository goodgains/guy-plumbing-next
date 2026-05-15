import { HomeSections, homeFaq } from "@/components/HomeSections";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema, localBusinessSchema, serviceSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { getPageBySlug } from "@/data/site-pages";

export const metadata = buildMetadata({
  title: "אינסטלטור 24/6 | סתימות, נזילות, ביובית וצילום קווים",
  description:
    "גיא האינסטלטור מספק שירות אינסטלטור 24/6 לפתיחת סתימות, איתור ותיקון נזילות, לחץ מים, ביובית, צילום קווי ביוב ושאיבת הצפות במרכז, בשפלה ובדרום.",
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
