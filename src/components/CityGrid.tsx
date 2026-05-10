import Link from "next/link";
import { MapPin } from "lucide-react";
import { cities } from "@/data/cities";
import { SectionHeading } from "./SectionHeading";

export function CityGrid() {
  return (
    <section className="bg-white py-20 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading
          eyebrow="אזורי שירות"
          title="שירות מהיר במרכז, בשפלה ובדרום"
          text="בחרו את העיר שלכם וקבלו מידע ממוקד על תקלות אופייניות באזור, זמינות חירום, שירותי אינסטלטור וביובית, ודרכי טיפול שמתאימות לבניינים, בתים ועסקים מקומיים."
        />
        <div className="space-y-10">
          <div>
            <h3 className="flex items-center gap-3 text-2xl font-black text-blue-950">
              <MapPin className="h-7 w-7 text-red-600" aria-hidden="true" />
              אינסטלטור לפי עיר
            </h3>
            <div className="mt-5 flex flex-wrap gap-3">
              {cities.map((city) => (
                <Link
                  key={city.plumberSlug}
                  href={`/${city.plumberSlug}`}
                  className="rounded-md bg-slate-100 px-5 py-3 text-base font-black text-slate-700 transition hover:-translate-y-0.5 hover:bg-blue-950 hover:text-white"
                >
                  אינסטלטור {city.phrase}
                </Link>
              ))}
            </div>
          </div>
          <div className="border-t border-slate-200 pt-10">
            <h3 className="flex items-center gap-3 text-2xl font-black text-blue-950">
              <MapPin className="h-7 w-7 text-red-600" aria-hidden="true" />
              ביובית לפי עיר
            </h3>
            <div className="mt-5 flex flex-wrap gap-3">
              {cities.map((city) => (
                <Link
                  key={city.sewerSlug}
                  href={`/${city.sewerSlug}`}
                  className="rounded-md bg-blue-950 px-5 py-3 text-base font-black text-white transition hover:-translate-y-0.5 hover:bg-red-600"
                >
                  ביובית {city.phrase}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
