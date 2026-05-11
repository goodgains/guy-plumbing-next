import Image from "next/image";
import { CheckCircle2, Camera, Gauge, ShieldCheck } from "lucide-react";

const proofCards = [
  {
    title: "אבחון לפני פעולה",
    text: "בודקים גישה, סימנים בשטח וסוג התקלה לפני שמפעילים ציוד.",
    icon: Camera,
  },
  {
    title: "ציוד מתאים",
    text: "ביובית, לחץ מים, צילום קווים וכלי פתיחה לפי הצורך.",
    icon: Gauge,
  },
  {
    title: "בדיקה בסיום",
    text: "מוודאים זרימה, מסבירים מה בוצע ומשאירים הנחיות ברורות.",
    icon: ShieldCheck,
  },
];

export function BeforeAfter() {
  return (
    <section className="cinematic-section relative overflow-hidden py-28 text-white md:py-40">
      <div className="absolute inset-0 soft-grid opacity-20" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#061226] to-transparent" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="grid gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
          <div className="relative min-h-[700px]">
            <figure className="absolute right-0 top-0 w-[78%] overflow-hidden rounded-lg premium-shadow">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/cinematic/underground-leak-cinematic.png"
                  alt="משאית ביובית לפני טיפול בתקלה"
                  fill
                  sizes="(min-width: 1024px) 48vw, 90vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/85 via-transparent to-transparent" aria-hidden="true" />
              </div>
              <figcaption className="absolute bottom-0 right-0 p-7 text-white">
                <p className="text-base font-black text-red-200">לפני העבודה</p>
                <h3 className="mt-2 max-w-md text-4xl font-black leading-tight">
                  מזהים את מקור התקלה ולא רצים ישר לפתוח
                </h3>
              </figcaption>
            </figure>

            <figure className="absolute bottom-0 left-0 w-[62%] overflow-hidden rounded-lg premium-shadow">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/cinematic/yard-excavation-cinematic.png"
                  alt="צילום קווי ביוב לאבחון התקלה"
                  fill
                  sizes="(min-width: 1024px) 34vw, 70vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 to-transparent" aria-hidden="true" />
              </div>
              <figcaption className="absolute bottom-0 right-0 p-6 text-white">
                <p className="text-base font-black text-red-200">אחרי אבחון</p>
                <h3 className="mt-2 text-3xl font-black leading-tight">טיפול ממוקד יותר</h3>
              </figcaption>
            </figure>

            <div className="glass-panel absolute left-8 top-20 hidden max-w-72 rounded-lg p-5 text-white md:block">
              <CheckCircle2 className="h-8 w-8 text-emerald-300" aria-hidden="true" />
              <p className="mt-4 text-2xl font-black">פחות ניחושים</p>
              <p className="mt-2 text-lg leading-8 text-blue-100">
                יותר שקט אחרי העבודה ופחות חזרה של אותה תקלה.
              </p>
            </div>
          </div>

          <div className="lg:-mr-10">
            <p className="text-lg font-black text-red-300">לפני ואחרי</p>
            <h2 className="mt-4 text-5xl font-black leading-[1.04] text-white md:text-6xl">
              טיפול שנראה טוב כי הוא מתחיל נכון
            </h2>
            <p className="mt-7 text-2xl leading-10 text-blue-100">
              בתקלות ביוב ואינסטלציה, ההבדל בין תיקון זמני לפתרון אמיתי הוא אבחון מסודר, ציוד מתאים ובדיקה בסיום.
            </p>

            <div className="mt-10 grid gap-5">
              {proofCards.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className={`dark-card rounded-lg p-6 ${index === 1 ? "lg:-mr-10" : ""}`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white">
                        <Icon className="h-7 w-7" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-2xl font-black text-white">{item.title}</h3>
                        <p className="mt-2 text-lg leading-8 text-blue-100">{item.text}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
