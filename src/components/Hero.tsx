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
  { label: "ביובית מוכנה לשטח", icon: Truck },
  { label: "פתיחת סתימות קשות", icon: Droplets },
  { label: "איתור וצילום קווים", icon: Wrench },
  { label: "שירות חירום 24/6", icon: Clock3 },
];

const trustStats = [
  ["24/6", "מענה לתקלות דחופות"],
  ["מהיר", "תיאום לפי אזור וסוג תקלה"],
  ["ציוד", "ביובית, מצלמה וכלי איתור"],
  ["שקוף", "הסבר ברור לפני עבודה"],
];

const responseSteps = [
  ["01", "מבינים את התקלה", "שואלים נכון, מזהים דחיפות ומכוונים לציוד המתאים."],
  ["02", "מגיעים מוכנים", "ביובית, מצלמה, ציוד פתיחה או איתור לפי מה שקורה בשטח."],
  ["03", "מסיימים מסודר", "בודקים זרימה, מסבירים מה בוצע ומשאירים הנחיות ברורות."],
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
      className={`relative isolate overflow-hidden bg-[#020914] text-white ${
        compact ? "min-h-[740px]" : "min-h-[820px] sm:min-h-[900px] lg:min-h-[980px]"
      }`}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="scale-[1.06] object-cover object-[58%_36%] opacity-100 brightness-[0.68] contrast-[1.24] saturate-[1.12] sm:object-[58%_40%] lg:object-[64%_44%]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,5,12,0.98)_0%,rgba(2,5,12,0.9)_26%,rgba(2,5,12,0.58)_53%,rgba(2,5,12,0.84)_100%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,9,20,0.42)_0%,rgba(2,9,20,0.18)_34%,rgba(2,9,20,0.96)_100%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_22%,rgba(255,255,255,0.14),transparent_18%),radial-gradient(circle_at_32%_50%,rgba(227,6,19,0.22),transparent_30%),radial-gradient(circle_at_86%_64%,rgba(14,165,233,0.12),transparent_25%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(118deg,transparent_0%,transparent_32%,rgba(227,6,19,0.18)_55%,transparent_78%)]" aria-hidden="true" />
      <div className="absolute inset-0 soft-grid opacity-25 mix-blend-screen" aria-hidden="true" />
      <div className="absolute inset-0 cinematic-grain opacity-20 mix-blend-overlay" aria-hidden="true" />
      <div className="absolute inset-0 cinematic-vignette" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#061226] via-[#061226]/82 to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#020914] via-[#020914]/55 to-transparent" aria-hidden="true" />
      <div className="absolute left-0 top-0 hidden h-full w-2/5 bg-gradient-to-r from-[#020914] via-[#020914]/78 to-transparent lg:block" aria-hidden="true" />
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

      <div className="relative mx-auto flex min-h-[inherit] max-w-7xl items-start px-4 pb-36 pt-40 sm:items-center sm:px-6 sm:py-24 lg:px-8">
        <div className="w-full">
          <div className="mx-auto min-w-0 max-w-3xl text-center sm:max-w-4xl lg:mx-0 lg:mr-0 lg:ml-auto lg:max-w-[820px] lg:text-right xl:max-w-[900px]">
            <p className="glass-panel inline-flex max-w-full items-center justify-center gap-3 rounded-lg px-4 py-3 text-sm font-black leading-6 text-white sm:px-5 sm:text-base md:text-lg">
              <Clock3 className="h-6 w-6 shrink-0 text-red-300" aria-hidden="true" />
              {eyebrow}
            </p>

            <h1 className="hero-distressed-text mx-auto mt-9 max-w-full break-words text-[2.35rem] font-black leading-[1.08] [text-wrap:balance] min-[390px]:text-[2.45rem] sm:text-5xl md:text-6xl lg:mx-0 lg:text-7xl xl:max-w-[900px] xl:text-[5.6rem]">
              {title}
            </h1>
            <p className="mx-auto mt-8 max-w-3xl break-words text-lg leading-8 text-[#e6ded2] drop-shadow-[0_6px_22px_rgba(0,0,0,0.72)] sm:text-2xl sm:leading-10 md:text-3xl md:leading-[1.5] lg:mx-0">
              {subtitle}
            </p>

            <div className="mt-12 hidden justify-center gap-4 sm:flex sm:flex-row lg:justify-start">
              <PhoneButton label={primaryLabel} className="min-h-[72px] w-full px-6 text-lg sm:w-auto sm:px-11 sm:text-xl" />
              <WhatsAppButton
                label={secondaryLabel}
                className="min-h-[72px] w-full px-6 text-lg !bg-white/95 !text-blue-950 hover:!bg-white sm:w-auto sm:px-11 sm:text-xl"
              />
            </div>

            <div className="mx-auto mt-12 hidden max-w-4xl gap-3 sm:grid sm:grid-cols-2 lg:mx-0 xl:grid-cols-4">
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

          <aside className="glass-panel mx-auto mt-16 hidden max-w-6xl rounded-lg p-4 text-right md:block lg:mr-12 lg:ml-0 lg:mt-20 lg:p-5">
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
