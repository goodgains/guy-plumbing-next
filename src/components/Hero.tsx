import Image from "next/image";
import Link from "next/link";
import {
  BadgeDollarSign,
  CheckCircle2,
  Clock3,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
  UserRound,
  Wrench,
} from "lucide-react";
import { phoneHref, phoneLabel, whatsappHref } from "@/data/business";

type BreadcrumbItem = {
  name: string;
  href: string;
};

type HeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  compact?: boolean;
  breadcrumbs?: BreadcrumbItem[];
};

const globalHeroImage = "/images/hero/emergency-van-rain.png";

const sideSignals = [
  { label: "שירות מקצועי, עד הגעתנו", icon: ShieldCheck },
  { label: "הגעה מהירה וזמן קצר", icon: Clock3 },
  { label: "אינסטלטורים מנוסים ומסודרים", icon: UserRound },
  { label: "פתרונות מתקדמים לצנרת וביוב", icon: Wrench },
  { label: "שקיפות מלאה ללא הפתעות", icon: BadgeDollarSign },
];

const quickHighlights = [
  { label: "ביובית מוכנה לשטח", icon: Truck },
  { label: "פתיחת סתימות קשות", icon: Wrench },
  { label: "איתור וצילום קווים", icon: CheckCircle2 },
  { label: "שירות חירום 24/6", icon: Clock3 },
];

const trustItems = [
  {
    title: "שירות 24/6",
    text: "זמינים 24 שעות ביממה, 6 ימים בשבוע",
    icon: Clock3,
  },
  {
    title: "הגעה מהירה",
    text: "זמן הגעה קצר ושירות בפריסה רחבה",
    icon: Truck,
  },
  {
    title: "מקצועיות ואמינות",
    text: "עבודה עם ציוד מתקדם וצוות מנוסה",
    icon: ShieldCheck,
  },
  {
    title: "מחירים הוגנים",
    text: "שקיפות מלאה לפני תחילת העבודה",
    icon: BadgeDollarSign,
  },
];

export function Hero({
  eyebrow,
  title,
  subtitle,
  imageAlt,
  primaryLabel = phoneLabel,
  secondaryLabel = "שליחת הודעה",
  compact = false,
  breadcrumbs = [],
}: HeroProps) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-[#020914] text-white ${
        compact ? "min-h-[720px] lg:min-h-[790px]" : "min-h-[760px] lg:min-h-[860px]"
      }`}
    >
      <Image
        src={globalHeroImage}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="scale-[1.03] object-cover object-[50%_50%] brightness-[0.66] contrast-[1.18] saturate-[1.08] sm:object-[48%_50%] lg:object-[38%_48%]"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,7,16,0.28)_0%,rgba(2,7,16,0.38)_34%,rgba(2,7,16,0.76)_64%,rgba(2,7,16,0.96)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_78%_42%,rgba(227,6,19,0.24),transparent_34%),radial-gradient(circle_at_48%_18%,rgba(96,165,250,0.14),transparent_30%),linear-gradient(180deg,rgba(2,9,20,0.66)_0%,transparent_26%,rgba(2,9,20,0.9)_100%)]"
        aria-hidden="true"
      />
      <div className="absolute inset-0 soft-grid opacity-20 mix-blend-screen" aria-hidden="true" />
      <div className="absolute inset-0 cinematic-grain opacity-22 mix-blend-overlay" aria-hidden="true" />
      <div className="absolute inset-y-0 right-0 w-3/5 bg-gradient-to-l from-[#020914] via-[#020914]/72 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#020914] via-[#020914]/88 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#020914]/92 to-transparent" aria-hidden="true" />

      <div dir="ltr" className="relative mx-auto grid min-h-[inherit] max-w-7xl items-center gap-10 px-4 pb-12 pt-16 sm:px-6 lg:grid-cols-[0.43fr_0.57fr] lg:px-8">
        <aside className="glass-panel order-2 hidden max-w-sm rounded-lg p-6 text-right lg:order-1 lg:block">
          <p className="flex items-center justify-end gap-3 text-lg font-black text-white">
            שירות מקצועי, עד הגעתנו
            <ShieldCheck className="h-6 w-6 text-red-300" aria-hidden="true" />
          </p>
          <div className="mt-6 divide-y divide-white/10">
            {sideSignals.slice(1).map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.label} className="flex items-center justify-between gap-5 py-4 text-blue-50">
                  <Icon className="h-5 w-5 shrink-0 text-blue-100/90" aria-hidden="true" />
                  <span className="text-base font-semibold leading-7">{item.label}</span>
                </div>
              );
            })}
          </div>
        </aside>

        <div dir="rtl" className="order-1 mx-auto w-full min-w-0 max-w-3xl text-center lg:order-2 lg:mx-0 lg:mr-auto lg:max-w-[760px] lg:text-right">
          {breadcrumbs.length ? (
            <nav aria-label="פירורי לחם" className="mb-10 text-sm font-black text-blue-100/90">
              <ol className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                <li>
                  <Link href="/" className="transition hover:text-white">
                    בית
                  </Link>
                </li>
                {breadcrumbs.map((item) => (
                  <li key={`${item.href}-${item.name}`} className="flex items-center gap-2">
                    <span className="text-white/35">/</span>
                    <Link href={item.href} className="transition hover:text-white">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <p className="inline-flex max-w-[21rem] flex-wrap items-center justify-center gap-3 rounded-lg border border-white/16 bg-white/[0.10] px-4 py-3 text-sm font-black leading-6 text-white shadow-2xl shadow-black/30 backdrop-blur-xl sm:max-w-full sm:px-5 sm:text-lg">
            {eyebrow}
            <Clock3 className="h-5 w-5 text-red-300" aria-hidden="true" />
          </p>

          <h1 className="hero-distressed-text mx-auto mt-8 max-w-[22rem] break-words text-[2.2rem] font-black leading-[1.06] [overflow-wrap:anywhere] [text-wrap:balance] min-[420px]:text-5xl sm:max-w-full sm:text-6xl md:text-7xl lg:mx-0 lg:max-w-[760px] xl:text-[5.6rem]">
            {title}
          </h1>

          <p className="mx-auto mt-8 max-w-[18rem] break-words text-[15px] font-semibold leading-8 text-[#f4efe7] drop-shadow-[0_8px_24px_rgba(0,0,0,0.78)] [overflow-wrap:anywhere] sm:max-w-2xl sm:text-2xl sm:leading-10 lg:mx-0">
            {subtitle}
          </p>

          <div className="mt-10 hidden justify-center gap-4 sm:flex lg:justify-start">
            <a
              href={phoneHref}
              className="inline-flex min-h-[68px] items-center justify-center gap-3 rounded-lg bg-red-600 px-9 text-xl font-black text-white shadow-2xl shadow-red-950/40 transition hover:-translate-y-0.5 hover:bg-red-500"
            >
              <Phone className="h-6 w-6" aria-hidden="true" />
              {primaryLabel}
            </a>
            <a
              href={whatsappHref}
              className="inline-flex min-h-[68px] items-center justify-center gap-3 rounded-lg border border-white/25 bg-white/[0.08] px-9 text-xl font-black text-white shadow-2xl shadow-black/30 backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white hover:text-blue-950"
            >
              <MessageCircle className="h-6 w-6" aria-hidden="true" />
              {secondaryLabel}
            </a>
          </div>

          <div className="mt-10 hidden grid-cols-2 gap-3 md:grid xl:grid-cols-4">
            {quickHighlights.map((item) => {
              const Icon = item.icon;

              return (
                <span key={item.label} className="glass-panel inline-flex min-h-16 items-center justify-center gap-3 rounded-lg px-4 py-3 text-base font-black text-blue-50">
                  <Icon className="h-5 w-5 text-red-300" aria-hidden="true" />
                  {item.label}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative mx-auto hidden max-w-7xl px-4 pb-10 md:block lg:mt-4">
        <div className="glass-panel grid overflow-hidden rounded-lg md:grid-cols-4">
          {trustItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className={`flex items-center justify-center gap-5 p-6 text-right ${index ? "border-r border-white/10" : ""}`}>
                <Icon className="h-9 w-9 shrink-0 text-red-500" aria-hidden="true" />
                <div>
                  <p className="text-xl font-black text-white">{item.title}</p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-blue-100">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
