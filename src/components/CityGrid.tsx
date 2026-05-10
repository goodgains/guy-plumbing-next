import Link from "next/link";
import { MapPin } from "lucide-react";
import { cities } from "@/data/cities";
import { SectionHeading } from "./SectionHeading";

export function CityGrid() {
  return (
    <section className="relative overflow-hidden bg-white py-20 md:py-32">
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-slate-100 to-transparent" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          eyebrow="אזורי שירות"
          title="שירות מהיר במרכז, בשפלה ובדרום"
          text="שירות מקומי לבתים פרטיים, בניינים, חניונים ועסקים. בכל עיר תמצאו מידע ממוקד על תקלות נפוצות, זמינות חירום ופתרונות שמתאימים לתשתיות באזור."
        />
        <div className="relative space-y-10">
          <div>
            <h3 className="flex items-center gap-3 text-2xl font-black text-blue-950">
              <MapPin className="h-7 w-7 text-red-600" aria-hidden="true" />
              אינסטלטור לפי עיר
            </h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {cities.map((city) => (
                <Link
                  key={city.plumberSlug}
                  href={`/${city.plumberSlug}`}
                  className="group rounded-lg border border-slate-200 bg-white px-5 py-4 text-base font-black text-slate-700 shadow-lg shadow-slate-200/50 transition hover:-translate-y-1 hover:border-blue-950/20 hover:bg-blue-950 hover:text-white hover:shadow-2xl hover:shadow-blue-950/20"
                >
                  <span className="block text-lg">אינסטלטור {city.phrase}</span>
                  <span className="mt-1 block text-sm font-bold text-slate-400 transition group-hover:text-blue-100">שירות מקומי ומהיר</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="border-t border-slate-200 pt-10">
            <h3 className="flex items-center gap-3 text-2xl font-black text-blue-950">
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
