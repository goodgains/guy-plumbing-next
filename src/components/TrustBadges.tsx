import { BadgeCheck, Clock3, ShieldCheck, Sparkles } from "lucide-react";

const badges = [
  {
    stat: "24/7",
    title: "זמינות חירום",
    text: "מענה לתקלות דחופות, הצפות וסתימות קשות.",
    icon: Clock3,
  },
  {
    stat: "מהיר",
    title: "הגעה לשטח",
    text: "תיאום לפי אזור, דחיפות וסוג התקלה.",
    icon: BadgeCheck,
  },
  {
    stat: "שנים",
    title: "ניסיון מקצועי",
    text: "עבודה עם דירות, עסקים, ועדי בתים ותשתיות ביוב.",
    icon: ShieldCheck,
  },
  {
    stat: "נקי",
    title: "אחריות ושקיפות",
    text: "הסבר ברור, טיפול מסודר וסיום נקי ככל האפשר.",
    icon: Sparkles,
  },
];

export function TrustBadges() {
  return (
    <section className="relative z-10 -mt-24 bg-[#061226] px-4 pb-16">
      <div className="glass-panel mx-auto grid max-w-7xl gap-1 rounded-lg p-3 text-white md:grid-cols-4">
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
