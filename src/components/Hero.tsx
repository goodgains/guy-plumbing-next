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
      className={`relative isolate overflow-hidden bg-[#061226] text-white ${
        compact ? "min-h-[740px]" : "min-h-[820px] sm:min-h-[900px] lg:min-h-[980px]"
      }`}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="scale-[1.03] object-cover object-[center_36%] opacity-100 brightness-[0.8] contrast-[1.18] saturate-[1.08] sm:object-[center_40%] lg:object-[center_44%]"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_38%,rgba(255,255,255,0.18),transparent_25%),radial-gradient(circle_at_72%_28%,rgba(227,6,19,0.18),transparent_34%),radial-gradient(circle_at_24%_72%,rgba(14,165,233,0.12),transparent_34%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,10,25,0.68),rgba(4,14,32,0.7)_34%,rgba(3,10,25,0.84)_62%,rgba(3,10,25,0.96))]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,10,25,0.34),transparent_28%,rgba(3,10,25,0.96)_100%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(118deg,transparent_0%,transparent_34%,rgba(227,6,19,0.18)_54%,transparent_76%)]" aria-hidden="true" />
      <div className="absolute inset-0 soft-grid opacity-35" aria-hidden="true" />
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

      <div className="relative mx-auto flex min-h-[inherit] max-w-7xl items-start px-4 pb-36 pt-40 sm:items-center sm:px-6 sm:py-24 lg:px-8">
        <div className="w-full">
          <div className="mx-auto min-w-0 max-w-3xl text-center sm:max-w-4xl lg:mx-0 lg:mr-0 lg:ml-auto lg:max-w-[820px] lg:text-right xl:max-w-[900px]">
            <p className="glass-panel inline-flex max-w-full items-center justify-center gap-3 rounded-lg px-4 py-3 text-sm font-black leading-6 text-white sm:px-5 sm:text-base md:text-lg">
              <Clock3 className="h-6 w-6 shrink-0 text-red-300" aria-hidden="true" />
              {eyebrow}
            </p>

            <h1 className="mx-auto mt-9 max-w-full break-words text-[2.35rem] font-black leading-[1.08] text-white [text-wrap:balance] min-[390px]:text-[2.45rem] sm:text-5xl md:text-6xl lg:mx-0 lg:text-7xl xl:max-w-[900px] xl:text-[5.6rem]">
              {title}
            </h1>
            <p className="mx-auto mt-8 max-w-3xl break-words text-lg leading-8 text-blue-50 sm:text-2xl sm:leading-10 md:text-3xl md:leading-[1.5] lg:mx-0">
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
