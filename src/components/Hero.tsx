import Image from "next/image";
import {
  Clock3,
  Droplets,
  Gauge,
  Truck,
  Wrench,
} from "lucide-react";
import { PhoneButton } from "./PhoneButton";
import { WhatsAppButton } from "./WhatsAppButton";

type HeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  compact?: boolean;
};

const highlights = [
  { label: "ביובית ושאיבות", icon: Truck },
  { label: "פתיחת סתימות", icon: Droplets },
  { label: "אינסטלטור חירום", icon: Wrench },
  { label: "זמינות 24/7", icon: Clock3 },
];

const trustStats = [
  ["24/7", "זמינות חירום"],
  ["מהיר", "תיאום לפי אזור"],
  ["מקצועי", "ציוד שטח מלא"],
  ["שקוף", "הסבר לפני עבודה"],
];

const responseSteps = [
  ["01", "אבחון מהיר", "מבינים את הדחיפות ואת סוג התקלה."],
  ["02", "הגעה עם ציוד", "ביובית, מצלמה או כלי פתיחה לפי צורך."],
  ["03", "בדיקה בסיום", "מוודאים זרימה ומסבירים מה נעשה."],
];

export function Hero({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt,
  primaryLabel = "חייג עכשיו",
  secondaryLabel = "שלח וואטסאפ",
  compact = false,
}: HeroProps) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-[#061226] text-white ${
        compact ? "min-h-[760px]" : "min-h-[900px] lg:min-h-[980px]"
      }`}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="scale-105 object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,10,25,0.98),rgba(5,16,38,0.88)_42%,rgba(7,23,51,0.7)_70%,rgba(3,10,25,0.92))]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,10,25,0.55),transparent_28%,rgba(3,10,25,0.94)_100%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_0%,transparent_42%,rgba(227,6,19,0.18)_56%,transparent_72%)]" aria-hidden="true" />
      <div className="absolute inset-0 soft-grid opacity-45" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#061226] to-transparent" aria-hidden="true" />
      <div className="absolute left-0 top-0 hidden h-full w-1/3 bg-gradient-to-r from-[#061226] via-[#061226]/70 to-transparent lg:block" aria-hidden="true" />
      <div className="glass-panel absolute left-8 top-1/3 hidden w-72 rounded-lg p-5 text-right xl:block">
        <p className="text-sm font-black text-red-200">ציוד שטח מוכן</p>
        <div className="mt-5 flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-white text-blue-950">
            <Gauge className="h-7 w-7" aria-hidden="true" />
          </span>
          <div>
            <p className="text-3xl font-black text-white">לחץ גבוה</p>
            <p className="mt-1 text-base leading-7 text-blue-100">פתיחת קווים, שטיפה ושאיבה לפי מצב התקלה.</p>
          </div>
        </div>
      </div>

      <div className="relative mx-auto flex min-h-[inherit] max-w-7xl items-center px-4 py-24 sm:px-6 lg:px-8">
        <div className="w-full">
          <div className="mx-auto min-w-0 max-w-5xl text-center lg:mx-0 lg:mr-0 lg:ml-auto lg:text-right">
            <p className="glass-panel inline-flex max-w-full items-center justify-center gap-3 rounded-lg px-4 py-3 text-sm font-black leading-6 text-white sm:px-5 sm:text-base md:text-lg">
              <Clock3 className="h-6 w-6 shrink-0 text-red-300" aria-hidden="true" />
              {eyebrow}
            </p>

            <h1 className="mx-auto mt-9 max-w-4xl break-words text-4xl font-black leading-[1.06] text-white [overflow-wrap:anywhere] [text-wrap:balance] min-[390px]:text-5xl sm:text-6xl md:text-7xl lg:mx-0 xl:max-w-5xl xl:text-8xl">
              {title}
            </h1>
            <p className="mx-auto mt-8 max-w-4xl break-words text-xl leading-9 text-blue-50 [overflow-wrap:anywhere] sm:text-2xl sm:leading-10 md:text-3xl md:leading-[1.5] lg:mx-0">
              {subtitle}
            </p>

            <div className="mt-12 hidden justify-center gap-4 sm:flex sm:flex-row lg:justify-start">
              <PhoneButton label={primaryLabel} className="min-h-[72px] w-full px-6 text-lg sm:w-auto sm:px-11 sm:text-xl" />
              <WhatsAppButton
                label={secondaryLabel}
                className="min-h-[72px] w-full px-6 text-lg !bg-white/95 !text-blue-950 hover:!bg-white sm:w-auto sm:px-11 sm:text-xl"
              />
            </div>

            <div className="mx-auto mt-12 grid max-w-4xl gap-3 pb-24 sm:grid-cols-2 sm:pb-0 lg:mx-0 xl:grid-cols-4">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <span
                    key={item.label}
                    className="glass-panel inline-flex min-h-16 items-center gap-3 rounded-lg px-4 py-3 text-base font-black text-blue-50"
                  >
                    <Icon className="h-6 w-6 text-red-300" aria-hidden="true" />
                    {item.label}
                  </span>
                );
              })}
            </div>
          </div>

          <aside className="glass-panel mx-auto mt-16 max-w-6xl rounded-lg p-4 text-right lg:mr-12 lg:ml-0 lg:mt-20 lg:p-5">
            <div className="grid gap-4 lg:grid-cols-[0.72fr_1.28fr] lg:items-stretch">
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-2">
                {trustStats.map(([value, label]) => (
                  <div key={label} className="rounded-lg bg-white/10 p-4">
                    <p className="text-3xl font-black text-white">{value}</p>
                    <p className="mt-2 text-sm font-black leading-6 text-blue-100">{label}</p>
                  </div>
                ))}
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                {responseSteps.map(([number, heading, text]) => (
                  <div key={heading} className="rounded-lg bg-white/10 p-5">
                    <span className="text-2xl font-black text-red-300">{number}</span>
                    <h2 className="mt-4 text-xl font-black text-white">{heading}</h2>
                    <p className="mt-2 text-base leading-7 text-blue-100">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
