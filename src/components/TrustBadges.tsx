import Image from "next/image";
import { BadgeCheck, Clock3, Gauge, ShieldCheck } from "lucide-react";

const badges = [
  {
    stat: "24/6",
    title: "מענה לתקלות דחופות",
    text: "כשמים עולים, ריח ביוב מתפשט או קו נסתם, מקבלים הכוונה מהירה וברורה.",
    icon: Clock3,
  },
  {
    stat: "מהיר",
    title: "הגעה ממוקדת",
    text: "מתאמים לפי עיר, סוג נכס ודחיפות כדי להגיע עם הכלים הנכונים.",
    icon: BadgeCheck,
  },
  {
    stat: "ציוד",
    title: "ביובית ואיתור מתקדם",
    text: "ציוד שטיפה, שאיבה, צילום קווים ואיתור נזילות לפי צורך אמיתי.",
    icon: Gauge,
  },
  {
    stat: "אמין",
    title: "שקיפות ומחיר הוגן",
    text: "הסבר לפני עבודה, טיפול מסודר ובדיקה שהתקלה נפתרה.",
    icon: ShieldCheck,
  },
];

export function TrustBadges() {
  return (
    <section className="relative z-10 -mt-24 overflow-hidden bg-[#061226] px-4 pb-16">
      <Image
        src="/images/cinematic/sewer-van-rain-wide.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[center_42%] opacity-20 blur-[1px]"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,18,38,0.76),#061226)]" aria-hidden="true" />
      <div className="glass-panel relative mx-auto grid max-w-7xl gap-1 rounded-lg p-3 text-white md:grid-cols-4">
        {badges.map((badge) => {
          const Icon = badge.icon;

          return (
            <div key={badge.title} className="rounded-lg bg-white/10 p-5 transition hover:bg-white/15 md:p-6">
              <div className="flex items-center justify-between gap-4">
                <p className="text-4xl font-black text-white md:text-5xl">{badge.stat}</p>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-white text-blue-950">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-5 text-2xl font-black text-white">{badge.title}</h3>
              <p className="mt-2 text-base leading-7 text-blue-100 md:text-lg md:leading-8">{badge.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
