import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { VideoGalleryClient } from "@/components/VideoGalleryClient";
import { videos } from "@/data/videos";
import { absoluteUrl } from "@/lib/seo";
import { breadcrumbSchema, localBusinessSchema, videoGallerySchema } from "@/lib/schema";

export function VideoGalleryPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "בית", path: "/" },
            { name: "גלריית וידאו", path: "/גלריה" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "גלריית וידאו - גיא האינסטלטור ושירותי ביובית",
            description: "סרטוני שטח מקצועיים של עבודות אינסטלציה, ביובית, איתור נזילות וצילום קווי ביוב.",
            url: absoluteUrl("/גלריה"),
            mainEntity: videoGallerySchema(videos),
          },
        ]}
      />
      <Breadcrumbs items={[{ name: "גלריית וידאו", href: "/גלריה" }]} />
      <main>
        <VideoGalleryClient
          videos={videos}
          eyebrow="גלריית עבודות אמיתיות"
          title="סרטוני אינסטלציה וביובית מהשטח"
          description="ריכזנו את הסרטונים החשובים בגלריה נקייה ומסודרת: איתור נזילות, צילום קווים, פתיחת סתימות, בדיקות לחץ ותיקוני צנרת אמיתיים."
        />
      </main>
    </>
  );
}
