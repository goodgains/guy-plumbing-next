import Link from "next/link";
import { MapPin } from "lucide-react";
import { cities } from "@/data/cities";
import { SectionHeading } from "./SectionHeading";

export function CityGrid() {
  return (
    <section className="cinematic-section relative overflow-hidden py-20 text-white md:py-32">
      <div className="absolute inset-0 soft-grid opacity-20" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#061226] to-transparent" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          eyebrow="אזורי שירות"
          title="שירות מהיר במרכז, בשפלה ובדרום"
          text="שירות מקומי לבתים פרטיים, בניינים, חניונים ועסקים. בכל עיר תמצאו מידע ממוקד על תקלות נפוצות, זמינות חירום ופתרונות שמתאימים לתשתיות באזור."
          tone="light"
        />
        <div className="relative space-y-10">
          <div>
            <h3 className="cool-subheading flex items-center gap-3 text-2xl font-black">
              <MapPin className="h-7 w-7 text-red-600" aria-hidden="true" />
              אינסטלטור לפי עיר
            </h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {cities.map((city) => (
                <Link
                  key={city.plumberSlug}
                  href={`/${city.plumberSlug}`}
                  className="group rounded-lg border border-white/10 bg-white/[0.06] px-5 py-4 text-base font-black text-blue-50 shadow-xl shadow-black/10 transition hover:-translate-y-1 hover:border-red-500/40 hover:bg-red-600 hover:text-white"
                >
                  <span className="block text-lg">אינסטלטור {city.phrase}</span>
                  <span className="mt-1 block text-sm font-bold text-blue-200 transition group-hover:text-white">שירות מקומי ומהיר</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="border-t border-white/10 pt-10">
            <h3 className="cool-subheading flex items-center gap-3 text-2xl font-black">
              <MapPin className="h-7 w-7 text-red-600" aria-hidden="true" />
              ביובית לפי עיר
            </h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {cities.map((city) => (
                <Link
                  key={city.sewerSlug}
                  href={`/${city.sewerSlug}`}
                  className="group rounded-lg bg-blue-950 px-5 py-4 text-base font-black text-white shadow-xl shadow-blue-950/20 transition hover:-translate-y-1 hover:bg-red-600 hover:shadow-2xl hover:shadow-red-900/20"
                >
                  <span className="block text-lg">ביובית {city.phrase}</span>
                  <span className="mt-1 block text-sm font-bold text-blue-100 transition group-hover:text-white">שאיבות, הצפות וסתימות קשות</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
