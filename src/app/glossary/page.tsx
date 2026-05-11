import { GlossaryIndex } from "@/components/GlossaryIndex";
import { JsonLd } from "@/components/JsonLd";
import { glossaryEntries } from "@/data/glossary";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "מילון אינסטלציה, ביוב ואיתור נזילות | גיא אינסטלציה וביובית",
  description:
    "מילון מקצועי למונחי אינסטלציה, ביוב, ניקוז ואיתור נזילות. שמירה על נכסי התוכן מהאתר הישן עם הסברים מודרניים, ברורים וקישורים לשירותים הרלוונטיים.",
  path: "/glossary",
  image: "/images/cinematic/work-gallery-collage.png",
});

export default function GlossaryPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema(),
          breadcrumbSchema([
            { name: "בית", path: "/" },
            { name: "מילון אינסטלציה", path: "/glossary" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "DefinedTermSet",
            name: "מילון אינסטלציה, ביוב ואיתור נזילות",
            url: absoluteUrl("/glossary"),
            hasDefinedTerm: glossaryEntries.map((entry) => ({
              "@type": "DefinedTerm",
              name: entry.title,
              url: absoluteUrl(`/glossary/${entry.slug}`),
            })),
          },
        ]}
      />
      <GlossaryIndex />
    </>
  );
}
