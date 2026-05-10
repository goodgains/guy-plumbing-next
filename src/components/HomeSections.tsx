import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Star,
} from "lucide-react";
import { business } from "@/data/business";
import { PhoneButton } from "./PhoneButton";
import { WhatsAppButton } from "./WhatsAppButton";

const vanImage = "/images/field/sewer-jetting-van.jpeg";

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

const heroPoints = ["הגעה מהירה", "ציוד מתקדם", "עבודה נקייה ושקופה"];

const services = [
  {
    title: "ביובית ושאיבות",
    text: "הצפות, בורות, קווי ביוב סתומים ושטיפה בלחץ כשהתקלה דורשת כוח אמיתי בשטח.",
    href: "/ביובית",
    image: vanImage,
  },
  {
    title: "פתיחת סתימות",
    text: "כיור, אסלה, מקלחת או קו ראשי. טיפול ממוקד שמחזיר זרימה בלי להפוך את הבית.",
    href: "/פתיחת-סתימות",
    image: "/images/field/open-sewer-manhole.jpeg",
  },
  {
    title: "איתור נזילות וצילום קווים",
    text: "איתור מקור התקלה לפני שבירה מיותרת: מצלמות, בדיקות לחץ ואבחון מדויק.",
    href: "/איתור-נזילות",
    image: "/images/field/pipe-camera-field-kit.jpeg",
  },
];

const process = [
  ["01", "מבינים את התקלה", "שיחה קצרה, תמונה בוואטסאפ אם צריך, והבנה מה באמת דחוף."],
  ["02", "מגיעים עם הציוד הנכון", "ביובית, מצלמה, איתור נזילות או ציוד פתיחה לפי מה שקורה בשטח."],
  ["03", "פותרים ומוודאים", "בודקים זרימה, מסבירים מה בוצע ומשאירים את המקום מסודר ככל האפשר."],
];

function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#020814] text-white">
      <div className="absolute inset-0 lg:hidden" aria-hidden="true">
        <Image
          src={vanImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_34%] brightness-[0.62] contrast-[1.14] saturate-[1.08]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,8,20,0.62),rgba(2,8,20,0.72)_45%,#020814_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_42%,rgba(227,6,19,0.18),transparent_38%)]" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_26%,rgba(227,6,19,0.16),transparent_32%),radial-gradient(circle_at_20%_70%,rgba(14,165,233,0.12),transparent_34%)]" aria-hidden="true" />
      <div className="absolute inset-0 soft-grid opacity-20" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-[780px] max-w-7xl items-center gap-10 px-4 pb-36 pt-20 sm:px-6 lg:min-h-[820px] lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:py-24">
        <div className="relative z-10 mx-auto max-w-[22rem] text-center sm:max-w-3xl lg:mx-0 lg:text-right">
          <p className="inline-flex items-center gap-3 rounded-lg border border-white/15 bg-white/10 px-5 py-3 text-base font-black text-white backdrop-blur-xl">
            <Clock3 className="h-6 w-6 text-red-300" aria-hidden="true" />
            זמינים 24/6 לשירות חירום
          </p>

          <h1 className="mt-8 text-[2.75rem] font-black leading-[1.08] text-white min-[390px]:text-[3rem] sm:text-6xl md:text-7xl xl:text-[6.4rem]">
            גיא האינסטלטור
            <span className="block text-red-500">ושירותי ביובית</span>
            <span className="block text-red-500">24/6</span>
          </h1>

          <p className="mx-auto mt-8 max-w-[21rem] text-lg font-bold leading-8 text-blue-50 sm:max-w-2xl sm:text-2xl sm:leading-10 lg:mx-0">
            שירות שטח מהיר, מדויק ואמין לבעיות אינסטלציה וביוב. מגיעים עם ציוד אמיתי, אבחון ברור ופתרון שמחזיר את המקום לשגרה.
          </p>

          <div className="mt-8 hidden flex-wrap justify-center gap-4 sm:flex lg:justify-start">
            {heroPoints.map((point) => (
              <span key={point} className="inline-flex items-center gap-2 text-base font-black text-blue-100">
                <CheckCircle2 className="h-5 w-5 text-red-400" aria-hidden="true" />
                {point}
              </span>
            ))}
          </div>

          <div className="mt-10 hidden gap-4 sm:flex">
            <PhoneButton label="חייג עכשיו" className="min-h-[76px] px-11 text-xl" />
            <WhatsAppButton label="שלח וואטסאפ" className="min-h-[76px] px-11 text-xl" />
          </div>
        </div>

        <div className="relative hidden min-h-[520px] lg:block lg:min-h-[690px]">
          <div className="absolute inset-0 -left-10 rounded-[2rem] bg-red-600/10 blur-3xl" aria-hidden="true" />
          <div className="relative h-full min-h-[520px] overflow-hidden rounded-lg border border-white/12 bg-white/[0.04] shadow-2xl shadow-black/40 lg:min-h-[690px]">
            <Image
              src={vanImage}
              alt="רכב שירות אינסטלציה וביובית עם ציוד מקצועי"
              fill
              priority
              sizes="(min-width: 1024px) 54vw, 100vw"
              className="object-cover object-[center_38%] brightness-[0.86] contrast-[1.14] saturate-[1.08]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgba(2,8,20,0.72)),linear-gradient(90deg,rgba(2,8,20,0.04),rgba(2,8,20,0.32))]" aria-hidden="true" />
            <div className="absolute bottom-0 right-0 max-w-xl p-7 md:p-10">
              <p className="text-base font-black text-red-200">ציוד שטח מוכן</p>
              <p className="mt-3 text-3xl font-black leading-tight text-white md:text-5xl">
                ביובית, שטיפה בלחץ, מצלמות ואיתור נזילות.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="relative overflow-hidden bg-[#020814] px-4 py-24 text-white md:py-32">
      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p className="text-base font-black text-red-300">מה אנחנו פותרים</p>
          <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl md:text-7xl">
            שלושה תחומים. פתרון אחד ברור.
          </h2>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {services.map((service) => (
            <Link key={service.title} href={service.href} className="group relative block min-h-[520px] overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]">
              <Image
                src={service.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover brightness-[0.78] contrast-[1.08] transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,8,20,0.06),rgba(2,8,20,0.9))]" aria-hidden="true" />
              <div className="relative flex min-h-[520px] flex-col justify-end p-8">
                <h3 className="text-4xl font-black leading-tight text-white">{service.title}</h3>
                <p className="mt-5 text-xl font-bold leading-9 text-blue-100">{service.text}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-lg font-black text-red-200">
                  לפרטים
                  <ArrowLeft className="h-5 w-5 transition group-hover:-translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section className="relative overflow-hidden bg-[#071226] px-4 py-24 text-white md:py-36">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_30%,rgba(227,6,19,0.14),transparent_34%)]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="relative min-h-[660px] overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/30">
          <Image
            src="/images/field/tracer-gas-garden.jpeg"
            alt="איתור נזילות עם ציוד מקצועי בשטח"
            fill
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="object-cover object-center brightness-[0.86] contrast-[1.08]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(7,18,38,0.9))]" aria-hidden="true" />
        </div>

        <div>
          <p className="text-base font-black text-red-300">ההבדל בשטח</p>
          <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl md:text-7xl">
            לא מגיעים לנחש. מגיעים לפתור.
          </h2>
          <p className="mt-8 max-w-2xl text-xl font-bold leading-9 text-blue-100 sm:text-2xl sm:leading-10">
            בתקלות מים וביוב, לחץ ומהירות לא מספיקים. צריך להבין את מקור הבעיה, לעבוד עם ציוד מתאים, להסביר ברור ולבדוק שהתקלה באמת נפתרה.
          </p>

          <div className="mt-12 space-y-8">
            {[
              ["מקצועיות אמיתית", "אבחון לפני פעולה, בלי שבירה מיותרת ובלי פתרונות זמניים."],
              ["ציוד מתקדם", "ביובית, מצלמת קווים, איתור נזילות וציוד פתיחה מקצועי."],
              ["שקיפות מלאה", "הסבר ברור לפני העבודה ומחיר הוגן בהתאם למצב בשטח."],
            ].map(([title, text]) => (
              <div key={title} className="border-t border-white/12 pt-6">
                <h3 className="text-2xl font-black text-white">{title}</h3>
                <p className="mt-2 max-w-xl text-lg leading-8 text-blue-100">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="relative overflow-hidden bg-[#020814] px-4 py-24 text-white md:py-32">
      <Image
        src={vanImage}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[center_42%] opacity-[0.12] brightness-[0.62] contrast-[1.12]"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[#020814]/80" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-base font-black text-red-300">איך זה עובד</p>
            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
              קצר. ברור. בלי עומס.
            </h2>
          </div>
          <p className="max-w-3xl text-xl font-bold leading-9 text-blue-100">
            כל התהליך בנוי כדי להחזיר שליטה מהר: להבין את התקלה, להגיע עם ציוד נכון, ולוודא שהפתרון עובד.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-3">
          {process.map(([number, title, text]) => (
            <div key={number} className="border-t border-white/14 pt-8">
              <span className="text-5xl font-black text-red-400">{number}</span>
              <h3 className="mt-8 text-3xl font-black text-white">{title}</h3>
              <p className="mt-4 max-w-sm text-lg font-bold leading-8 text-blue-100">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalSection() {
  return (
    <section className="relative overflow-hidden bg-[#020814] px-4 py-24 text-white md:py-36">
      <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-lg border border-white/12 bg-[#071226] shadow-2xl shadow-black/35 lg:grid-cols-[1fr_1fr]">
        <div className="relative min-h-[520px]">
          <Image
            src={vanImage}
            alt="רכב שירות ביובית ואינסטלציה"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[center_42%] brightness-[0.78] contrast-[1.12]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(2,8,20,0.74))]" aria-hidden="true" />
        </div>

        <div className="relative flex min-h-[520px] flex-col justify-center p-8 text-right md:p-12 lg:p-16">
          <div className="mb-8 flex gap-1 text-red-400" aria-label="5 כוכבים">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="h-5 w-5 fill-current" aria-hidden="true" />
            ))}
          </div>
          <blockquote className="text-3xl font-black leading-tight text-white md:text-5xl">
            “הגיעו מהר, הסבירו מה הבעיה, טיפלו מסודר והשאירו אותנו רגועים.”
          </blockquote>
          <p className="mt-6 text-lg font-bold text-blue-200">לקוח שירות חירום, אזור המרכז</p>

          <div className="mt-12 border-t border-white/12 pt-10">
            <h2 className="text-4xl font-black leading-tight text-white md:text-6xl">
              צריך לפתור את זה עכשיו?
            </h2>
            <p className="mt-6 max-w-xl text-xl font-bold leading-9 text-blue-100">
              שלחו וואטסאפ או התקשרו. נבין את הדחיפות ונכוון אתכם לפתרון הנכון.
            </p>
            <div className="mt-10 hidden gap-4 sm:flex">
              <PhoneButton label="חייג עכשיו" className="min-h-[74px] px-10 text-xl" />
              <WhatsAppButton label="שלח וואטסאפ" className="min-h-[74px] px-10 text-xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeSections() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <StorySection />
      <ProcessSection />
      <FinalSection />
    </>
  );
}
