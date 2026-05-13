import Image from "next/image";
import Link from "next/link";
import { Clock3, MapPin, Phone, ShieldCheck, Truck } from "lucide-react";
import { business, phoneHref, phoneLabel } from "@/data/business";
import { cities } from "@/data/cities";
import { mainServices } from "@/data/services";

const footerTrust = [
  { label: "בודקים לפני שמחליפים", value: "אבחון", icon: Clock3 },
  { label: "פתרון שמתאים לתקלה", value: "מדויק", icon: Truck },
  { label: "שומרים על הבית נקי", value: "מסודר", icon: ShieldCheck },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#061226] pb-24 text-white md:pb-0">
      <Image
        src="/images/cinematic/sewer-van-rain-wide.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-20"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,18,38,0.92),rgba(6,18,38,0.98))]" aria-hidden="true" />
      <div className="absolute inset-0 soft-grid opacity-25" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <p className="text-lg font-black text-red-300">זמינים כשצריך לפתור תקלה באמת</p>
            <h2 className="mt-4 max-w-3xl text-5xl font-black leading-[1.04] md:text-6xl">
              {business.name}
            </h2>
            <p className="mt-6 max-w-3xl text-xl leading-9 text-blue-100">
              שירותי אינסטלציה וביובית 24/6 לבית, לעסק ולבניינים משותפים באזורי המרכז, השפלה והדרום. עבודה נקייה, אבחון ברור וציוד שטח מקצועי.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href={phoneHref}
                className="inline-flex min-h-16 items-center justify-center gap-3 rounded-lg bg-red-600 px-8 py-4 text-lg font-black text-white shadow-2xl shadow-red-950/25 transition hover:-translate-y-0.5 hover:bg-red-700"
              >
                <Phone className="h-6 w-6" aria-hidden="true" />
                <span>{phoneLabel}</span>
              </a>
              <Link
                href="/צור-קשר"
                className="inline-flex min-h-16 items-center justify-center rounded-lg bg-white/95 px-8 py-4 text-lg font-black text-blue-950 shadow-2xl shadow-blue-950/20 transition hover:bg-white"
              >
                קבל הצעת מחיר
              </Link>
            </div>
          </div>

          <div className="glass-panel rounded-lg p-4">
            <div className="grid gap-3 sm:grid-cols-3">
              {footerTrust.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.label} className="rounded-lg bg-white/10 p-5">
                    <Icon className="h-7 w-7 text-red-300" aria-hidden="true" />
                    <p className="mt-4 text-3xl font-black">{item.value}</p>
                    <p className="mt-1 text-base font-bold text-blue-100">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h3 className="text-2xl font-black text-white">אזורי שירות</h3>
            <p className="mt-4 flex items-start gap-3 text-lg leading-8 text-blue-100">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-red-300" aria-hidden="true" />
              <span>{business.serviceAreas.join(" · ")}</span>
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-xl font-black text-white">שירותים מרכזיים</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  className="rounded-lg bg-red-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-blue-950"
                  href="/blog"
                >
                  מדריכים מקצועיים
                </Link>
                <Link
                  className="rounded-lg bg-white/10 px-4 py-3 text-sm font-bold text-blue-100 transition hover:bg-white hover:text-blue-950"
                  href="/גלריה"
                >
                  גלריית וידאו
                </Link>
                <Link
                  className="rounded-lg bg-white/10 px-4 py-3 text-sm font-bold text-blue-100 transition hover:bg-white hover:text-blue-950"
                  href="/glossary"
                >
                  מילון אינסטלציה
                </Link>
                {mainServices.map((service) => (
                  <Link
                    key={service.slug}
                    className="rounded-lg bg-white/10 px-4 py-3 text-sm font-bold text-blue-100 transition hover:bg-white hover:text-blue-950"
                    href={`/${service.slug}`}
                  >
                    {service.shortTitle}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-black text-white">ערים מרכזיות</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {cities.slice(0, 10).map((city) => (
                  <Link
                    key={city.plumberSlug}
                    className="rounded-lg bg-white/10 px-4 py-3 text-sm font-bold text-blue-100 transition hover:bg-white hover:text-blue-950"
                    href={`/${city.plumberSlug}`}
                  >
                    {city.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-blue-100 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} {business.name}</span>
          <span>אינסטלטור · ביובית · פתיחת סתימות · איתור נזילות</span>
        </div>
      </div>
    </footer>
  );
}
