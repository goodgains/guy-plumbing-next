import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeDollarSign,
  Camera,
  CheckCircle2,
  CircleDollarSign,
  CirclePlus,
  Clock3,
  Droplets,
  Gauge,
  Headphones,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Star,
  Toilet,
  Truck,
  UserRound,
  Wrench,
} from "lucide-react";
import { phoneHref, phoneLabel, whatsappHref } from "@/data/business";

const vanImage = "/images/cinematic/sewer-van-rain-close.png";
const heroImage = "/images/hero/emergency-van-rain.png";

const homeFaq = [
  {
    question: "כמה זמן לוקח להגיע?",
    answer: "בדרך כלל מתאמים הגעה מהירה לפי אזור וסוג התקלה. בתקלות דחופות מקבלים עדיפות.",
  },
  {
    question: "האם השירות זמין בשבת וחג?",
    answer: "השירות פעיל 24/6. במקרים דחופים נשמח לקבל פרטים בוואטסאפ ולכוון לפי זמינות צוותים.",
  },
  {
    question: "כמה עולה פתיחת סתימה?",
    answer: "המחיר תלוי במיקום הסתימה, בגישה ובציוד הנדרש. מקבלים הסבר לפני תחילת העבודה.",
  },
  {
    question: "האם יש אחריות על העבודה?",
    answer: "כן, בהתאם לסוג העבודה ולמצב התשתית בשטח. מסבירים מראש מה כולל הטיפול.",
  },
];

export { homeFaq };

const trustItems = [
  { title: "שירות 24/6", text: "זמינים 24 שעות ביממה 6 ימים בשבוע", icon: Clock3 },
  { title: "הגעה מהירה", text: "זמן הגעה קצר ושירות בפריסה רחבה", icon: Truck },
  { title: "מקצועיות ואמינות", text: "עבודה עם ציוד מתקדם וצוות מוסמך", icon: ShieldCheck },
  { title: "מחירים הוגנים", text: "שקיפות מלאה ללא הפתעות", icon: BadgeDollarSign },
];

const services = [
  {
    title: "איתור נזילות",
    text: "איתור נזילות מים בטכנולוגיה מתקדמת ללא הרס.",
    href: "/איתור-נזילות",
    image: "/images/cinematic/tracer-gas-garden-cinematic.png",
    icon: Wrench,
  },
  {
    title: "שאיבת קווים",
    text: "שטיפת קווי ביוב בלחץ מים גבוה לניקוי יסודי.",
    href: "/שאיבות-ביוב",
    image: "/images/cinematic/open-sewer-manhole-cinematic.png",
    icon: Droplets,
  },
  {
    title: "תיקוני אינסטלציה",
    text: "תיקונים והחלפת ציוד, ברזים, אסלות, ניאגרות ועוד.",
    href: "/אינסטלטור",
    image: "/images/cinematic/technician-clog-emergency.png",
    icon: Wrench,
  },
  {
    title: "צילום קווי ביוב",
    text: "צילום קווי ביוב לאיתור בעיות ושורשים בעזרת מצלמות מתקדמות.",
    href: "/צילום-קווי-ביוב",
    image: "/images/cinematic/pipe-camera-field-cinematic.png",
    icon: Camera,
  },
  {
    title: "שירותי ביובית",
    text: "שאיבת בורות, הצפות, פינוי ביוב וציוד מתקדם.",
    href: "/ביובית",
    image: vanImage,
    icon: Truck,
  },
  {
    title: "פתיחת סתימות",
    text: "פתיחת סתימות מכל סוג בכיור, באמבטיה, ברצפה ובקווי ניקוז.",
    href: "/פתיחת-סתימות",
    image: "/images/cinematic/active-pipe-burst-cinematic.png",
    icon: Toilet,
  },
];

const reasons = [
  { title: "מחירים הוגנים", text: "מחירים ברורים ותמורה מלאה לכסף ללא הפתעות מיותרות", icon: CircleDollarSign },
  { title: "שירות 24/6", text: "זמינים 24 שעות ביממה 6 ימים בשבוע", icon: Clock3 },
  { title: "הגעה מהירה", text: "זמינות גבוהה ופריסה רחבה לכל אזור בו אתה נמצא", icon: Truck },
  { title: "שירות אישי", text: "יחס אישי, הקשבה מלאה ותוצאה ללא פשרות", icon: UserRound },
  { title: "ציוד מתקדם", text: "ציוד טכנולוגי מתקדם לביצוע כל סוגי העבודות", icon: Gauge },
  { title: "ניסיון ומקצועיות", text: "ניסיון של שנים וידע מקצועי ללקוחות מרוצים", icon: ShieldCheck },
];

const steps = [
  { n: "1", title: "פונים אלינו", text: "מחייגים עכשיו או שולחים וואטסאפ עם פרטי התקלה", icon: Phone },
  { n: "2", title: "מאתרים את הבעיה", text: "מגיעים אליכם, מאתרים את הבעיה בדיוק", icon: Search },
  { n: "3", title: "מבצעים פתרון", text: "מגיעים עם הציוד ומטפלים בבעיה מקצועית", icon: Truck },
  { n: "4", title: "שקט ואתם מרוצים", text: "בדיקה סופית, שירות אדיב, מחירים הוגנים ושקט לזמן ארוך", icon: CheckCircle2 },
];

const cities = ["תל אביב", "חולון", "רמת גן", "ראשון לציון", "יהוד מונוסון", "רמת גן", "רחובות", "נס ציונה", "בת ים"];

const reviews = [
  { name: "אביב ב.", city: "חולון", text: "פתחו בעיה מורכבת שלא אחרים הצליחו לפתור." },
  { name: "מיכל ל.", city: "פתח תקווה", text: "שירות מעולה, צוות אדיב ומחיר הוגן." },
  { name: "יוסי מ.", city: "תל אביב", text: "הגיעו אליי בחצי שעה, מקצועיים ברמה גבוהה." },
];

function ButtonRow() {
  return (
    <div className="mt-8 hidden flex-row-reverse gap-5 sm:flex">
      <a href={phoneHref} className="inline-flex min-h-16 items-center justify-center gap-3 rounded-md bg-red-600 px-9 text-xl font-black text-white shadow-2xl shadow-red-950/30 transition hover:bg-red-700">
        <Phone className="h-6 w-6" aria-hidden="true" />
        {phoneLabel}
      </a>
      <a href={whatsappHref} className="inline-flex min-h-16 items-center justify-center gap-3 rounded-md border border-white/25 bg-white/[0.08] px-9 text-xl font-black text-[#f2eadf] shadow-2xl shadow-black/25 backdrop-blur transition hover:bg-white/[0.14]">
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
        שליחת הודעה
      </a>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#020914] text-white">
      <div className="absolute inset-y-0 right-0 hidden w-[74vw] max-w-[1536px] lg:block" aria-hidden="true">
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          sizes="74vw"
          className="object-cover object-center brightness-[0.72] contrast-[1.16] saturate-[1.08]"
        />
      </div>
      <div className="absolute inset-0 lg:hidden" aria-hidden="true">
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[61%_50%] brightness-[0.7] contrast-[1.16] saturate-[1.08]"
        />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,5,12,0.96)_0%,rgba(2,5,12,0.9)_25%,rgba(2,5,12,0.48)_52%,rgba(2,5,12,0.16)_72%,rgba(2,5,12,0.5)_100%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,9,20,0.25)_0%,rgba(2,9,20,0.18)_42%,rgba(2,9,20,0.86)_100%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_11%,rgba(255,255,255,0.18),transparent_18%),radial-gradient(circle_at_31%_56%,rgba(227,6,19,0.18),transparent_28%)]" aria-hidden="true" />

      <div dir="ltr" className="relative mx-auto grid min-h-[590px] max-w-7xl items-center px-4 pb-8 pt-16 sm:px-6 lg:min-h-[635px] lg:grid-cols-[0.58fr_0.42fr] lg:pt-12">
        <div dir="rtl" className="mx-auto w-full max-w-[620px] text-center lg:mx-0 lg:text-right">
          <p className="mx-auto text-center text-lg font-normal tracking-normal text-[#d9cfbf] drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)] sm:text-xl lg:max-w-[620px] lg:translate-x-20">
            שירותי חירום <span className="font-medium text-red-500">24/6</span>
          </p>
          <h1 className="hero-distressed-text mx-auto mt-8 max-w-[22rem] text-[2.45rem] font-black leading-[1.02] min-[390px]:text-[2.55rem] sm:max-w-none sm:text-7xl lg:mx-0 lg:text-[4.9rem] xl:text-[5.35rem]">
            גיא האינסטלטור
            <span className="mt-2 block">ושירותי ביובית</span>
          </h1>
          <p className="mx-auto mt-8 max-w-[19rem] text-lg font-bold leading-8 text-[#e6ded2] drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)] sm:max-w-[560px] sm:text-3xl sm:leading-[1.45] lg:mx-0">
            פתרונות אינסטלציה, ביובית ושאיבות 24/6 במרכז, בשפלה ובדרום.
          </p>
          <div className="mx-auto mt-10 grid max-w-[22rem] grid-cols-2 border-y border-white/14 py-5 text-center text-[#e9e1d6] sm:max-w-[540px] sm:grid-cols-4 lg:mx-0">
            {["פריסה רחבה", "זמינות 24/6", "שירות מקצועי", "מחירים הוגנים"].map((item) => (
              <span key={item} className="border-l border-white/14 px-3 text-base font-black leading-6 last:border-l-0">
                <CheckCircle2 className="mx-auto mb-3 h-7 w-7 text-red-500" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
          <ButtonRow />
        </div>
        <div aria-hidden="true" />
      </div>

      <div className="mx-auto max-w-7xl px-4">
        <div className="grid overflow-hidden rounded-md border border-white/14 bg-white/[0.04] shadow-2xl shadow-black/25 backdrop-blur md:grid-cols-4">
          {trustItems.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="flex flex-col items-center gap-3 border-b border-white/10 p-6 text-center last:border-b-0 md:flex-row md:items-start md:gap-4 md:border-b-0 md:border-l md:text-right md:last:border-l-0">
                <Icon className="h-10 w-10 shrink-0 text-red-500" aria-hidden="true" />
                <div>
                  <h3 className="text-xl font-black text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-blue-100">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="bg-[#020914] px-4 pt-5 text-white">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-black">השירותים שלנו</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3 lg:grid-cols-6">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link key={service.title} href={service.href} className="group relative min-h-[255px] overflow-hidden rounded-md border border-white/14 bg-white/[0.04] text-center shadow-xl shadow-black/20">
                <Image src={service.image} alt="" fill sizes="(min-width: 1024px) 16vw, 50vw" className="object-cover brightness-[0.54] contrast-[1.08] transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,9,20,0.18),rgba(2,9,20,0.86))]" aria-hidden="true" />
                <div className="relative flex min-h-[255px] flex-col items-center justify-end p-4">
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-black text-white">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-blue-100">{service.text}</p>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="mt-4 flex justify-center">
          <Link href="/אינסטלטור" className="inline-flex min-h-10 items-center gap-2 rounded-md border border-white/20 bg-white/[0.04] px-8 text-base font-black text-white">
            לכל השירותים שלנו
            <ArrowLeft className="h-4 w-4 text-red-500" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="bg-[#020914] px-4 py-5 text-white">
      <div className="mx-auto max-w-7xl border-y border-white/10 py-5">
        <h2 className="text-center text-3xl font-black">למה לבחור בנו?</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3 lg:grid-cols-6">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <div key={reason.title} className="text-center">
                <Icon className="mx-auto h-12 w-12 text-red-600" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-black">{reason.title}</h3>
                <p className="mx-auto mt-2 max-w-[150px] text-sm leading-6 text-blue-100">{reason.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="bg-[#020914] px-4 pb-5 text-white">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-black">איך אנחנו עובדים?</h2>
        <div className="relative mt-5 grid gap-5 md:grid-cols-4">
          <div className="absolute left-10 right-10 top-8 hidden border-t border-dashed border-red-500/50 md:block" aria-hidden="true" />
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div key={step.n} className="relative rounded-md border border-white/10 bg-white/[0.04] p-5 text-right shadow-xl shadow-black/15">
                <span className="absolute -top-3 right-5 flex h-7 w-7 items-center justify-center rounded-full bg-red-600 text-sm font-black text-white">{step.n}</span>
                <Icon className="mr-auto h-8 w-8 text-white/80" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-black text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-blue-100">{step.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Areas() {
  return (
    <section className="bg-[#020914] px-4 pb-5 text-white">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[1fr_0.95fr_0.75fr]">
        <div>
          <h2 className="mb-3 text-center text-2xl font-black">אזורי שירות</h2>
          <div className="grid grid-cols-3 gap-3">
            {cities.map((city, index) => (
              <Link key={`${city}-${index}`} href={`/אינסטלטור-ב${city.replaceAll(" ", "-")}`} className="flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/10 bg-white/[0.04] text-sm font-black text-blue-50">
                <MapPin className="h-4 w-4 text-red-500" aria-hidden="true" />
                {city}
              </Link>
            ))}
          </div>
          <Link href="/צור-קשר" className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/10 bg-white/[0.04] text-base font-black">
            לכל אזורי השירות
            <ArrowLeft className="h-4 w-4 text-red-500" aria-hidden="true" />
          </Link>
        </div>

        <div className="relative min-h-[220px] overflow-hidden rounded-md border border-white/10 bg-[#d7e0da]">
          <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(30deg,rgba(30,64,175,.18)_1px,transparent_1px),linear-gradient(110deg,rgba(15,118,110,.14)_1px,transparent_1px)] [background-size:42px_42px]" aria-hidden="true" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative h-52 w-52 rounded-full border border-red-500/50 bg-red-500/10">
              <div className="absolute inset-8 rounded-full border border-red-500/60 bg-red-500/10" />
              <div className="absolute inset-16 rounded-full border border-red-500/80 bg-red-500/15" />
              <MapPin className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 text-red-600" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="rounded-md border border-white/10 bg-white/[0.04] p-7 text-center">
          <h2 className="text-3xl font-black">שירות בפריסה רחבה</h2>
          <p className="mt-4 text-xl leading-9 text-blue-100">אנחנו מגיעים מהר לכל מקום באזור המרכז והסביבה.</p>
          <a href={phoneHref} className="mt-6 inline-flex min-h-14 items-center justify-center gap-2 rounded-md bg-red-600 px-8 text-lg font-black text-white">
            חייג עכשיו
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function ReviewsFaq() {
  return (
    <section className="bg-[#020914] px-4 pb-5 text-white">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-md border border-white/10 bg-white/[0.04] p-5">
          <h2 className="text-center text-2xl font-black">לקוחות מספרים</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {reviews.map((review) => (
              <article key={review.name} className="rounded-md bg-white/[0.06] p-5 text-center">
                <div className="flex justify-center gap-1 text-red-500">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-6 text-blue-50">“{review.text}”</p>
                <p className="mt-4 font-black">{review.name}</p>
                <p className="text-sm text-blue-200">{review.city}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="rounded-md border border-white/10 bg-white/[0.04] p-5">
          <h2 className="text-center text-2xl font-black">שאלות נפוצות</h2>
          <div className="mt-4 space-y-3">
            {homeFaq.map((item) => (
              <details key={item.question} className="group rounded-md border border-white/12 bg-white/[0.03] px-4 py-3">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-base font-bold">
                  {item.question}
                  <CirclePlus className="h-5 w-5 shrink-0 text-white/80" aria-hidden="true" />
                </summary>
                <p className="mt-3 text-sm leading-6 text-blue-100">{item.answer}</p>
              </details>
            ))}
          </div>
          <Link href="/צור-קשר" className="mx-auto mt-3 flex min-h-10 w-fit items-center justify-center rounded-md border border-white/15 px-10 font-black">
            לכל השאלות
          </Link>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="bg-[#020914] px-4 pb-8 text-white">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[0.25fr_0.45fr_0.3fr] lg:items-center">
        <div className="rounded-md border border-white/10 bg-white/[0.04] p-6 text-center">
          <Headphones className="mx-auto h-14 w-14 text-red-500" aria-hidden="true" />
          <p className="mt-3 text-lg font-black">חייג עכשיו 24/6</p>
          <p className="mt-2 text-sm leading-6 text-blue-100">איש מקצוע מהיר לכל שאלה ובקשה</p>
        </div>

        <div className="text-center">
          <h2 className="text-4xl font-black leading-tight">
            סתימה? הצפה? בעיית אינסטלציה?
            <span className="block">אנחנו כאן בשבילך <span className="text-red-500">24/6</span></span>
          </h2>
          <div className="mt-5 flex justify-center gap-4">
            <a href={whatsappHref} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-md bg-emerald-500 px-10 text-lg font-black text-white">שלח וואטסאפ</a>
            <a href={phoneHref} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-md bg-red-600 px-10 text-lg font-black text-white">חייג עכשיו</a>
          </div>
        </div>

        <div className="relative min-h-[150px] overflow-hidden rounded-md border border-white/10">
          <Image src={vanImage} alt="" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover object-[center_42%] brightness-[0.66] contrast-[1.12]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,9,20,0.2),rgba(2,9,20,0.82))]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

export function HomeSections() {
  return (
    <>
      <Hero />
      <Services />
      <WhyUs />
      <Process />
      <Areas />
      <ReviewsFaq />
      <FinalCTA />
    </>
  );
}
