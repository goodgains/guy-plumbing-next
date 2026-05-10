import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Droplets,
  Gauge,
  PhoneCall,
  Search,
  ShieldCheck,
  Star,
  Truck,
  Wrench,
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

const heroMarks = [
  "הגעה מהירה",
  "ציוד מתקדם",
  "מקצועיות ללא פשרות",
];

const trustStrip = [
  { value: "24/6", label: "מענה לתקלות דחופות", icon: Clock3 },
  { value: "מהיר", label: "תיאום לפי אזור וסוג תקלה", icon: Truck },
  { value: "ציוד", label: "ביובית, מצלמות וכלי איתור", icon: Gauge },
  { value: "שקוף", label: "הסבר ברור לפני העבודה", icon: ShieldCheck },
];

const serviceTiles = [
  {
    title: "ביובית ושאיבות",
    text: "שאיבת בורות, הצפות, קווי ביוב סתומים ושטיפה בלחץ כשהתקלה דורשת כוח אמיתי בשטח.",
    href: "/ביובית",
    image: vanImage,
    icon: Truck,
    accent: "שירות דחוף",
  },
  {
    title: "פתיחת סתימות",
    text: "כיור, אסלה, מקלחת או קו ראשי. מטפלים במקור הסתימה ולא רק בסימן הראשון.",
    href: "/פתיחת-סתימות",
    image: "/images/field/open-sewer-manhole.jpeg",
    icon: Droplets,
    accent: "זרימה חוזרת",
  },
  {
    title: "איתור וצילום קווים",
    text: "איתור נזילות, צילום קווי ביוב ובדיקות שמונעות שבירה מיותרת וניחושים יקרים.",
    href: "/איתור-נזילות",
    image: "/images/field/pipe-camera-field-kit.jpeg",
    icon: Camera,
    accent: "אבחון מדויק",
  },
];

const serviceLinks = [
  ["אינסטלטור", "/אינסטלטור"],
  ["ביובית", "/ביובית"],
  ["פתיחת סתימות", "/פתיחת-סתימות"],
  ["איתור נזילות", "/איתור-נזילות"],
  ["צילום קווי ביוב", "/צילום-קווי-ביוב"],
  ["שאיבות ביוב", "/שאיבות-ביוב"],
];

const proofPoints = [
  { title: "מקצועיות אמיתית", text: "אבחון לפני פעולה, בלי ניחושים ובלי תיקונים מיותרים.", icon: BadgeCheck },
  { title: "הגעה מהירה", text: "מכוונים את הצוות לפי אזור וסוג התקלה כבר בשיחה.", icon: Truck },
  { title: "ציוד מתקדם", text: "ביובית, מצלמת קווים, איתור נזילות וציוד פתיחה מקצועי.", icon: Gauge },
  { title: "מחירים הוגנים", text: "הסבר ברור לפני העבודה ושקיפות מלאה לאורך הטיפול.", icon: ShieldCheck },
  { title: "ניסיון בשטח", text: "תשתיות ישנות, שורשים, שומנים, הצפות וקווי ניקוז עמוסים.", icon: Wrench },
  { title: "עבודה מסודרת", text: "בודקים זרימה, משאירים הנחיות ומסיימים נקי ככל האפשר.", icon: ClipboardCheck },
];

const processSteps = [
  {
    number: "01",
    title: "שיחה קצרה",
    text: "מבינים אם מדובר בסתימה, נזילה, הצפה או קו ביוב.",
    icon: PhoneCall,
  },
  {
    number: "02",
    title: "אבחון בשטח",
    text: "בודקים את מקור התקלה לפני שמתחילים פעולה.",
    icon: Search,
  },
  {
    number: "03",
    title: "טיפול מדויק",
    text: "משתמשים בציוד המתאים לתקלה, לא בפתרון כללי.",
    icon: Gauge,
  },
  {
    number: "04",
    title: "בדיקה וסיום",
    text: "מוודאים זרימה, מסבירים מה בוצע ומשאירים המלצה.",
    icon: CheckCircle2,
  },
];

const testimonials = [
  {
    quote:
      "הגיעו מהר, הסבירו מה הבעיה בקו הביוב וטיפלו בלי להפוך את כל החצר. שירות רגוע ומקצועי.",
    name: "ועד בית",
    place: "רמת גן",
  },
  {
    quote:
      "שלחנו צילום בוואטסאפ, קיבלנו הכוונה ברורה והצוות הגיע עם הציוד הנכון. הסתימה נפתרה במקום.",
    name: "משפחה פרטית",
    place: "חולון",
  },
  {
    quote:
      "היה לנו ריח ביוב בעסק וחשש להשבתה. האבחון היה מסודר, המחיר ברור והטיפול היה נקי.",
    name: "בעל עסק",
    place: "תל אביב",
  },
];

function CinematicHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#020814] text-white">
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src={vanImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_34%] brightness-[0.78] contrast-[1.16] saturate-[1.08] md:object-[center_42%]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_22%,rgba(255,255,255,0.16),transparent_24%),radial-gradient(circle_at_68%_42%,rgba(227,6,19,0.22),transparent_32%),linear-gradient(90deg,rgba(2,8,20,0.56),rgba(2,8,20,0.64)_35%,rgba(2,8,20,0.9)_68%,#020814)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,8,20,0.24),transparent_36%,#020814_100%)]" />
        <div className="absolute inset-0 soft-grid opacity-25" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-24 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
        <div className="grid min-h-[760px] items-center gap-12 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="hidden min-h-[560px] lg:block" aria-hidden="true" />

          <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-right">
            <p className="inline-flex items-center gap-3 rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-base font-black text-white shadow-2xl shadow-black/30 backdrop-blur-xl">
              <Clock3 className="h-6 w-6 text-red-300" aria-hidden="true" />
              זמינים 24/6 לשירות חירום
            </p>

            <h1 className="mx-auto mt-8 max-w-full text-4xl font-black leading-[1.08] tracking-normal text-white min-[390px]:text-[2.85rem] sm:text-6xl md:text-7xl lg:mx-0 xl:text-[6rem]">
              גיא האינסטלטור
              <span className="mt-2 block text-red-500">ושירותי ביובית</span>
              <span className="mt-1 block text-red-500">24/6</span>
            </h1>

            <p className="mx-auto mt-7 max-w-[21rem] text-base font-bold leading-8 text-blue-50 sm:max-w-2xl sm:text-2xl sm:leading-10 lg:mx-0">
              שירות שטח מקצועי, מהיר ואמין לבעיות אינסטלציה וביוב. מגיעים עם ציוד אמיתי, אבחון ברור ופתרון שמחזיר את המקום לשגרה.
            </p>

            <div className="mt-8 hidden flex-wrap justify-center gap-4 sm:flex lg:justify-start">
              {heroMarks.map((item) => (
                <span key={item} className="inline-flex items-center gap-2 text-base font-black text-blue-100">
                  <CheckCircle2 className="h-5 w-5 text-red-400" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-10 hidden flex-col justify-center gap-4 sm:flex sm:flex-row lg:justify-start">
              <PhoneButton label="חייג עכשיו" className="min-h-[74px] px-10 text-xl" />
              <WhatsAppButton
                label="שלח וואטסאפ"
                className="min-h-[74px] px-10 text-xl !bg-emerald-500 hover:!bg-emerald-600"
              />
            </div>
          </div>
        </div>

        <div className="relative -mt-10 hidden rounded-lg border border-white/15 bg-white/[0.08] p-4 shadow-2xl shadow-black/30 backdrop-blur-xl md:block">
          <div className="grid divide-x divide-x-reverse divide-white/10 md:grid-cols-4">
            {trustStrip.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.label} className="flex items-center gap-4 px-5 py-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-red-600/15 text-red-300">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-2xl font-black text-white">{item.value}</p>
                    <p className="mt-1 text-sm font-bold leading-6 text-blue-100">{item.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function MainServices() {
  return (
    <section className="relative overflow-hidden bg-[#020814] px-4 py-20 text-white md:py-28">
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#020814] to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(227,6,19,0.14),transparent_30%)]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <div>
            <p className="text-base font-black text-red-300">השירותים המרכזיים</p>
            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
              פחות רעש, יותר פתרון בשטח
            </h2>
          </div>
          <p className="max-w-3xl text-xl font-bold leading-9 text-blue-100">
            כשיש תקלה דחופה לא צריך אתר שמעמיס. צריך להבין מהר מה הבעיה, מי מגיע ומה הפתרון. אלה השירותים שמכסים את רוב תקלות האינסטלציה והביוב.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <ServiceTile service={serviceTiles[0]} featured />
          <div className="grid gap-5">
            {serviceTiles.slice(1).map((service) => (
              <ServiceTile key={service.title} service={service} />
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {serviceLinks.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.06] px-5 text-base font-black text-blue-50 transition hover:-translate-y-0.5 hover:border-red-300/50 hover:bg-white/[0.1]"
            >
              {label}
              <ArrowLeft className="h-4 w-4 text-red-300" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceTile({
  service,
  featured = false,
}: {
  service: (typeof serviceTiles)[number];
  featured?: boolean;
}) {
  const Icon = service.icon;

  return (
    <Link
      href={service.href}
      className={`group relative isolate overflow-hidden rounded-lg border border-white/12 bg-white/[0.06] shadow-2xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-red-300/50 ${
        featured ? "min-h-[560px]" : "min-h-[270px]"
      }`}
    >
      <Image
        src={service.image}
        alt=""
        fill
        sizes={featured ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 42vw, 100vw"}
        className={`object-cover transition duration-700 group-hover:scale-105 ${
          featured ? "object-[center_42%]" : "object-center"
        }`}
      />
      <div
        className={`absolute inset-0 ${
          featured
            ? "bg-[linear-gradient(180deg,rgba(2,8,20,0.04),rgba(2,8,20,0.78))]"
            : "bg-[linear-gradient(180deg,rgba(2,8,20,0.16),rgba(2,8,20,0.9))]"
        }`}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_18%,rgba(227,6,19,0.18),transparent_28%)]" aria-hidden="true" />
      <div className="relative flex h-full min-h-[inherit] flex-col justify-end p-7 md:p-10">
        <div className="mb-8 flex items-center justify-between gap-4">
          <span className="rounded-lg bg-red-600 px-4 py-2 text-sm font-black text-white">{service.accent}</span>
          <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-white text-blue-950 shadow-2xl">
            <Icon className="h-7 w-7" aria-hidden="true" />
          </span>
        </div>
        <h3 className={`${featured ? "text-4xl md:text-6xl" : "text-3xl md:text-4xl"} font-black leading-tight text-white`}>
          {service.title}
        </h3>
        <p className={`${featured ? "max-w-2xl text-xl md:text-2xl" : "max-w-xl text-lg md:text-xl"} mt-5 font-bold leading-9 text-blue-100`}>
          {service.text}
        </p>
        <span className="mt-8 inline-flex items-center gap-2 text-lg font-black text-red-200">
          לפרטים
          <ArrowLeft className="h-5 w-5 transition group-hover:-translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#071226] px-4 py-20 text-white md:py-28">
      <div className="absolute inset-0 soft-grid opacity-20" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="relative min-h-[560px] overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] shadow-2xl shadow-black/25">
          <Image
            src="/images/field/tracer-gas-garden.jpeg"
            alt="איתור נזילות עם ציוד מקצועי בשטח"
            fill
            sizes="(min-width: 1024px) 46vw, 100vw"
            className="object-cover object-center brightness-[0.84] contrast-[1.08]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(7,18,38,0.92))]" aria-hidden="true" />
          <div className="absolute bottom-0 right-0 max-w-xl p-8 md:p-10">
            <p className="text-base font-black text-red-200">ציוד אמיתי. עבודה אמיתית.</p>
            <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
              לא מגיעים לנחש. מגיעים לפתור.
            </h2>
          </div>
        </div>

        <div>
          <p className="text-base font-black text-red-300">למה לבחור בנו</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
            שירות חירום יכול להיות מהיר וגם מדויק
          </h2>
          <p className="mt-6 max-w-3xl text-xl font-bold leading-9 text-blue-100">
            המטרה היא לא “לסמן וי”, אלא להשאיר אתכם עם פתרון ברור, מחיר הוגן ותחושה שיש מי שמבין את התקלה עד הסוף.
          </p>

          <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {proofPoints.map((point) => {
              const Icon = point.icon;

              return (
                <div key={point.title} className="flex gap-4 border-t border-white/10 pt-6">
                  <Icon className="mt-1 h-7 w-7 shrink-0 text-red-300" aria-hidden="true" />
                  <div>
                    <h3 className="text-2xl font-black text-white">{point.title}</h3>
                    <p className="mt-2 text-lg leading-8 text-blue-100">{point.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="relative overflow-hidden bg-[#020814] px-4 py-20 text-white md:py-28">
      <Image
        src={vanImage}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[center_42%] opacity-[0.16] brightness-[0.65] contrast-[1.12]"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#020814,rgba(2,8,20,0.9)_45%,#020814)]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p className="text-base font-black text-red-300">איך אנחנו עובדים</p>
          <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
            תהליך קצר, ברור ומסודר גם כשהתקלה דחופה
          </h2>
        </div>

        <div className="relative mt-16 grid gap-8 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-l from-transparent via-red-400/45 to-transparent lg:block" aria-hidden="true" />
          {processSteps.map((step) => {
            const Icon = step.icon;

            return (
              <article key={step.number} className="relative">
                <div className="flex items-center gap-4">
                  <span className="relative z-10 flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border border-red-300/35 bg-[#0d1b34] text-2xl font-black text-red-200 shadow-2xl shadow-black/30">
                    {step.number}
                  </span>
                  <Icon className="h-8 w-8 text-red-300 lg:hidden" aria-hidden="true" />
                </div>
                <h3 className="mt-8 text-3xl font-black text-white">{step.title}</h3>
                <p className="mt-4 max-w-sm text-lg font-bold leading-8 text-blue-100">{step.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden bg-[#071226] px-4 py-20 text-white md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(227,6,19,0.14),transparent_32%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <p className="text-base font-black text-red-300">לקוחות מספרים</p>
            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
              אמון נבנה בשטח
            </h2>
          </div>
          <p className="max-w-3xl text-xl font-bold leading-9 text-blue-100">
            בתקלות מים וביוב אנשים זוכרים בעיקר איך התנהלו איתם: האם הגיעו בזמן, האם הסבירו, והאם המקום חזר לעבוד.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-lg border border-white/10 bg-white/[0.06] p-7 shadow-2xl shadow-black/15 backdrop-blur">
              <div className="flex gap-1 text-red-400" aria-label="5 כוכבים">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-5 w-5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-8 text-xl font-bold leading-9 text-blue-50">“{item.quote}”</p>
              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="text-lg font-black text-white">{item.name}</p>
                <p className="mt-1 text-base font-bold text-blue-200">{item.place}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[#020814] px-4 py-20 text-white md:py-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-lg border border-white/12 bg-[#071226] shadow-2xl shadow-black/30">
        <Image
          src={vanImage}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[center_42%] opacity-55 brightness-[0.68] contrast-[1.16]"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,8,20,0.58),rgba(2,8,20,0.78)_40%,#020814_82%)]" aria-hidden="true" />
        <div className="relative grid min-h-[520px] items-center gap-8 p-8 md:p-12 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="hidden lg:block" aria-hidden="true" />
          <div className="max-w-3xl text-right">
            <p className="inline-flex items-center gap-3 rounded-lg bg-red-600 px-5 py-3 text-lg font-black text-white">
              <Clock3 className="h-6 w-6" aria-hidden="true" />
              שירות חירום 24/6
            </p>
            <h2 className="mt-7 text-4xl font-black leading-tight sm:text-5xl md:text-7xl">
              סתימה, הצפה או נזילה?
              <span className="block text-red-400">אנחנו כאן בשבילך.</span>
            </h2>
            <p className="mt-7 max-w-2xl text-xl font-bold leading-9 text-blue-100">
              שלחו תמונה בוואטסאפ או התקשרו. נבין את הדחיפות, נכוון אתכם בשיחה ונגיע עם הציוד הנכון.
            </p>
            <div className="mt-10 hidden flex-col gap-4 sm:flex sm:flex-row">
              <PhoneButton label="חייג עכשיו לשירות מהיר" className="min-h-[74px] px-10 text-xl" />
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
      <CinematicHero />
      <MainServices />
      <WhyChooseUs />
      <ProcessSection />
      <TestimonialsSection />
      <FinalCTA />
    </>
  );
}
