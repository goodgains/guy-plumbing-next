import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, PhoneCall, Truck, Wrench } from "lucide-react";
import { business } from "@/data/business";
import { BeforeAfter } from "./BeforeAfter";
import { CityGrid } from "./CityGrid";
import { CTASection } from "./CTASection";
import { FAQ } from "./FAQ";
import { FieldWorkGallery } from "./FieldWorkGallery";
import { Hero } from "./Hero";
import { Reviews } from "./Reviews";
import { ServiceGrid } from "./ServiceGrid";
import { SectionHeading } from "./SectionHeading";
import { TrustBadges } from "./TrustBadges";

const homeFaq = [
  {
    question: "האם השירות זמין 24/7?",
    answer:
      "כן. לתקלות חירום כמו הצפות, סתימות קשות ונזילות פעילות ניתן לקבל מענה 24/7 לפי זמינות צוותים באזור.",
  },
  {
    question: "באילו אזורים אתם עובדים?",
    answer: `השירות ניתן באזורי ${business.serviceAreas.join(", ")}.`,
  },
  {
    question: "איך יודעים אם צריך ביובית?",
    answer:
      "אם הסתימה בקו ראשי, יש הצפה, בור מלא או מים שעולים מנקודות ניקוז, לרוב צריך ביובית לשאיבה או שטיפה בלחץ.",
  },
  {
    question: "האם אפשר לשלוח וואטסאפ לפני הגעה?",
    answer:
      "כן. מומלץ לשלוח תיאור קצר, עיר, תמונה או סרטון. זה עוזר להבין את הדחיפות ולהגיע עם הציוד הנכון.",
  },
];

export { homeFaq };

const reasons = [
  "מענה לתקלות דחופות בדירות, עסקים וחניונים.",
  "בדיקה מסודרת לפני שמתחילים לפתוח קיר, ריצוף או קו ביוב.",
  "אינסטלטור, ביובית, מצלמה ואיתור נזילות תחת קורת גג אחת.",
  "הסבר ברור לדיירים, ועד בית או בעל עסק לפני ביצוע העבודה.",
  "היכרות עם תשתיות ישנות, שורשים, שומנים וקווי ניקוז עמוסים.",
  "משאירים מקום מסודר ומוודאים זרימה לפני שעוזבים.",
];

export function HomeSections() {
  return (
    <>
      <Hero
        eyebrow="זמינים 24/7 לשירות חירום"
        title="אינסטלטור וביובית 24/7"
        subtitle="שירות שטח מהיר לבתים, עסקים ובניינים: פתיחת סתימות, שאיבות ביוב, איתור נזילות וצילום קווי ביוב עם ציוד מתאים כבר מההגעה."
        image="/images/field/sewer-jetting-van.jpeg"
        imageAlt="ביובית מקצועית לשירות אינסטלציה וביוב"
        primaryLabel="חייג עכשיו"
        secondaryLabel="שלח וואטסאפ"
      />
      <TrustBadges />
      <ServiceGrid />
      <FieldWorkGallery />

      <section className="relative overflow-hidden bg-[#eef3f8] py-24 md:py-36">
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <div className="relative overflow-hidden rounded-lg bg-blue-950 p-8 text-white premium-shadow md:p-12">
            <Image
              src="/images/field/tracer-gas-garden.jpeg"
              alt="טכנאי אינסטלציה מקצועי בשטח"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover opacity-32"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,13,31,0.96),rgba(4,13,31,0.76))]" aria-hidden="true" />
            <div className="relative">
            <SectionHeading
              eyebrow="למה לבחור בנו"
              title="שירות מקומי שמרגיש יציב, ברור ומקצועי מהרגע הראשון"
              text="בתקלות מים וביוב צריך להגיע מהר, אבל לא לעבוד על עיוור. קודם מבינים איפה התקלה, מסבירים מה רואים בשטח, מטפלים בצורה ממוקדת ובודקים שהקו או הצנרת חזרו לעבוד."
              tone="light"
            />
            <div className="mt-12 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/צור-קשר"
                className="inline-flex min-h-[72px] items-center justify-center gap-3 rounded-lg bg-red-600 px-9 py-4 text-xl font-black text-white shadow-2xl shadow-red-950/25 transition hover:-translate-y-0.5 hover:bg-red-700"
              >
                <PhoneCall className="h-6 w-6" aria-hidden="true" />
                קבל הצעת מחיר
              </Link>
              <Link
                href="/ביובית"
                className="inline-flex min-h-[72px] items-center justify-center gap-3 rounded-lg bg-white/95 px-9 py-4 text-xl font-black text-blue-950 shadow-2xl shadow-blue-950/20 transition hover:bg-white"
              >
                שירותי ביובית
                <ArrowLeft className="h-6 w-6" aria-hidden="true" />
              </Link>
            </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((item) => (
              <div key={item} className="rounded-lg bg-white/85 p-6 shadow-xl shadow-slate-300/30 backdrop-blur">
                <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-emerald-600" aria-hidden="true" />
                <p className="mt-4 text-xl font-bold leading-9 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#061226] py-24 md:py-36">
        <div className="absolute inset-0 soft-grid opacity-30" aria-hidden="true" />
        <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative min-h-[640px] overflow-hidden rounded-lg bg-blue-950 p-8 text-white premium-shadow md:p-12">
            <Image
              src="/images/field/sewer-jetting-van.jpeg"
              alt="ביובית בפעולה"
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,13,31,0.25),rgba(4,13,31,0.92))]" aria-hidden="true" />
            <div className="relative flex min-h-[540px] flex-col justify-end">
              <Truck className="h-16 w-16 text-red-300" aria-hidden="true" />
              <h2 className="mt-8 max-w-3xl text-5xl font-black leading-tight md:text-7xl">
                ביובית לשאיבות, הצפות וסתימות קשות
              </h2>
              <p className="mt-7 max-w-3xl text-2xl leading-10 text-blue-100">
                קו ביוב חסום, בור מלא, הצפה בחניון או סתימה שחוזרת שוב ושוב. ביובית מאפשרת שאיבה, שטיפה בלחץ וצילום קו כשצריך להבין מה קורה בפנים.
              </p>
              <Link
                href="/ביובית"
                className="mt-10 inline-flex min-h-16 w-fit items-center gap-3 rounded-lg bg-red-600 px-8 py-4 text-lg font-black text-white shadow-2xl shadow-red-950/25 transition hover:bg-red-700"
              >
                לעמוד ביובית
                <ArrowLeft className="h-6 w-6" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="glass-panel flex flex-col justify-between gap-8 rounded-lg p-8 text-white md:p-12">
            <div>
              <Wrench className="h-16 w-16 text-red-600" aria-hidden="true" />
              <h2 className="mt-8 text-5xl font-black leading-tight text-white">
                אינסטלציה לבית ולעסק
              </h2>
              <p className="mt-6 text-2xl leading-10 text-blue-100">
                פתיחת סתימות, איתור נזילות, תיקוני צנרת, ברזים, אסלות ונקודות מים. השירות מתאים לדירות, בתים פרטיים, עסקים ובניינים משותפים.
              </p>
            </div>
            <div className="space-y-4 border-t border-white/15 pt-7">
              {["פתיחת סתימות", "איתור נזילות", "שירות חירום 24/7"].map((item) => (
                <p key={item} className="flex items-center gap-3 text-xl font-black text-white">
                  <CheckCircle2 className="h-6 w-6 text-emerald-600" aria-hidden="true" />
                  {item}
                </p>
              ))}
            </div>
            <Link
              href="/אינסטלטור"
              className="inline-flex min-h-16 w-fit items-center gap-3 rounded-lg bg-white px-8 py-4 text-lg font-black text-blue-950 shadow-2xl shadow-blue-950/20 transition hover:bg-blue-50"
            >
              לעמוד אינסטלטור
              <ArrowLeft className="h-6 w-6" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title="צריך לפתור את זה עכשיו?"
        text="סתימה שעולה מהניקוז, הצפה בחצר או ריח ביוב בבניין לא מחכים לזמן נוח. התקשרו או שלחו תמונה בוואטסאפ ונכוון אתכם לפי המצב בשטח."
      />
      <CityGrid />
      <BeforeAfter />
      <Reviews />
      <FAQ items={homeFaq} />
      <CTASection />
    </>
  );
}
