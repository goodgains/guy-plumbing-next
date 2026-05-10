import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ClipboardCheck, Gauge, PhoneCall, Search, ShieldCheck, Truck, Wrench } from "lucide-react";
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
    question: "האם השירות זמין 24/6?",
    answer:
      "כן. לתקלות חירום כמו הצפות, סתימות קשות ונזילות פעילות ניתן לקבל מענה 24/6 לפי זמינות צוותים באזור.",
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
  "מקצועיות אמיתית בשטח: אבחון לפני פעולה, לא ניחושים ולא תיקונים מיותרים.",
  "הגעה מהירה עם ציוד שמתאים לתקלה, מהדירה ועד קו הביוב הראשי.",
  "ביובית, מצלמת קווים, ציוד איתור וכלי פתיחה תחת אחריות אחת.",
  "הסבר ברור לדיירים, ועד בית או בעל עסק לפני שמתחילים לעבוד.",
  "ניסיון עם תשתיות ישנות, שורשים, שומנים, הצפות וקווי ניקוז עמוסים.",
  "מחירים הוגנים, עבודה מסודרת ובדיקה שהבעיה באמת נפתרה.",
];

const processSteps = [
  {
    number: "01",
    title: "שיחה קצרה שמכוונת נכון",
    text: "מבינים אם מדובר בסתימה, הצפה, נזילה או קו ביוב, ושואלים את הפרטים שעוזרים להגיע מוכנים.",
    icon: PhoneCall,
  },
  {
    number: "02",
    title: "אבחון בשטח לפני עבודה",
    text: "בודקים נקודות ניקוז, קווי מים, סימני רטיבות וגישה לביובית לפני שמחליטים על פעולה.",
    icon: Search,
  },
  {
    number: "03",
    title: "טיפול עם ציוד מתאים",
    text: "משתמשים בביובית, מצלמה, ציוד פתיחה או איתור לפי מה שהתקלה באמת דורשת.",
    icon: Gauge,
  },
  {
    number: "04",
    title: "בדיקה והסבר בסיום",
    text: "מוודאים זרימה, מסבירים מה בוצע ונותנים המלצה פשוטה כדי לצמצם חזרה של התקלה.",
    icon: ClipboardCheck,
  },
];

export function HomeSections() {
  return (
    <>
      <Hero
        eyebrow="זמינים 24/6 לשירות חירום"
        title="גיא האינסטלטור ושירותי ביובית"
        subtitle="שירות שטח מקצועי, מהיר ואמין לבעיות אינסטלציה וביוב: פתיחת סתימות, שאיבות, איתור נזילות וצילום קווי ביוב עם ציוד אמיתי שמגיע מוכן לעבודה."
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
              text="בתקלות מים וביוב צריך להגיע מהר, אבל גם לעבוד חכם. קודם מבינים את מקור הבעיה, מסבירים מה רואים בשטח, מטפלים בצורה ממוקדת ובודקים שהקו או הצנרת חזרו לעבוד כמו שצריך."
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
              {["פתיחת סתימות", "איתור נזילות", "שירות חירום 24/6"].map((item) => (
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

      <section className="relative overflow-hidden bg-[#061226] py-24 text-white md:py-32">
        <div className="absolute inset-0 soft-grid opacity-25" aria-hidden="true" />
        <Image
          src="/images/field/sewer-jetting-van.jpeg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[center_42%] opacity-[0.18] brightness-[0.65] contrast-[1.12]"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#061226,rgba(6,18,38,0.88)_42%,#061226)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <SectionHeading
              eyebrow="איך אנחנו עובדים"
              title="תהליך ברור, רגוע ומקצועי גם כשהתקלה דחופה"
              text="המטרה היא לפתור מהר, אבל בלי לחץ מיותר ובלי עבודה לא מדויקת. כל שלב בנוי כדי להבין, לטפל ולוודא שהבעיה באמת מאחוריכם."
              tone="light"
            />
            <div className="hidden items-center gap-3 rounded-lg border border-white/15 bg-white/[0.08] p-5 text-blue-100 backdrop-blur md:flex">
              <ShieldCheck className="h-9 w-9 shrink-0 text-red-300" aria-hidden="true" />
              <p className="text-lg font-bold leading-8">
                עבודה שקופה: אבחון, הצעת פעולה, טיפול ובדיקה בסיום.
              </p>
            </div>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => {
              const Icon = step.icon;

              return (
                <article key={step.number} className="group relative overflow-hidden rounded-lg border border-white/12 bg-white/[0.07] p-6 backdrop-blur transition hover:-translate-y-1 hover:bg-white/[0.1] md:p-7">
                  <div className="absolute -left-10 -top-10 h-28 w-28 rounded-full bg-red-500/12 blur-2xl transition group-hover:bg-red-500/20" aria-hidden="true" />
                  <div className="relative flex items-center justify-between gap-4">
                    <span className="text-4xl font-black text-red-300">{step.number}</span>
                    <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-white text-blue-950 shadow-2xl shadow-blue-950/20">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="relative mt-8 text-2xl font-black text-white">{step.title}</h3>
                  <p className="relative mt-4 text-lg leading-8 text-blue-100">{step.text}</p>
                </article>
              );
            })}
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
