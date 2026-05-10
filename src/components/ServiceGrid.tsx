import { mainServices, services } from "@/data/services";
import { ServiceCard } from "./ServiceCard";
import { SectionHeading } from "./SectionHeading";

type ServiceGridProps = {
  compact?: boolean;
  slugs?: string[];
};

export function ServiceGrid({ compact = false, slugs }: ServiceGridProps) {
  const items = slugs
    ? slugs
        .map((slug) => services.find((service) => service.slug === slug))
        .filter((service): service is (typeof services)[number] => Boolean(service))
    : compact
      ? mainServices.slice(0, 4)
      : [
          ...mainServices.filter((service) => service.slug === "ביובית"),
          ...mainServices.filter((service) => service.slug !== "ביובית"),
        ];

  return (
    <section className="relative overflow-hidden bg-[#061226] py-24 md:py-36">
      <div className="absolute inset-0 soft-grid opacity-25" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-72 bg-[linear-gradient(180deg,#020817,rgba(6,18,38,0))]" aria-hidden="true" />
      <div className="absolute inset-x-0 top-36 h-px bg-white/40" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <SectionHeading
            eyebrow="שירותים"
            title="שירותי שטח שמטפלים במקור התקלה, לא רק בסימפטום"
            text="ביובית, אינסטלציה, צילום קווים, איתור נזילות ושאיבות חירום. כל שירות בנוי סביב אבחון ברור, ציוד מתאים ועבודה שמחזירה לכם שקט מהר."
            tone="light"
          />
          <div className="glass-panel hidden rounded-lg p-6 text-white lg:block">
            <p className="text-4xl font-black">24/6</p>
            <p className="mt-2 text-lg font-bold leading-8 text-blue-100">
              שירות חירום עם תיאום מהיר, אבחון ברור וציוד שמתאים למה שקורה בשטח, בלי ניפוח ובלי הבטחות ריקות.
            </p>
          </div>
        </div>
        <div className={`mt-16 grid gap-8 ${compact ? "md:grid-cols-2 lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {items.map((service, index) => (
            <ServiceCard
              key={service.slug}
              service={service}
              featured={!compact && !slugs && service.slug === "ביובית"}
              className={
                !compact && !slugs && service.slug !== "ביובית"
                  ? index % 2 === 0
                    ? "lg:translate-y-10"
                    : "lg:-translate-y-3"
                  : ""
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
