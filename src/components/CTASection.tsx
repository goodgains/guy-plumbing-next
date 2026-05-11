import Image from "next/image";
import { Clock3, ShieldCheck, Truck } from "lucide-react";
import { PhoneButton } from "./PhoneButton";
import { WhatsAppButton } from "./WhatsAppButton";

type CTASectionProps = {
  title?: string;
  text?: string;
};

export function CTASection({
  title = "תקלה דחופה? מקבלים מענה עכשיו",
  text = "חייגו או שלחו וואטסאפ, נקבל פרטים ונכוון אתכם לפתרון המתאים לפי סוג התקלה והאזור.",
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#061226] px-4 py-24 text-white md:py-36">
      <div className="absolute inset-0 soft-grid opacity-35" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/10 to-transparent" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-lg premium-shadow">
          <Image
            src="/images/cinematic/sewer-van-rain-close.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[center_42%] opacity-50 brightness-[0.72] contrast-[1.12]"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_30%,rgba(255,255,255,0.12),transparent_28%),linear-gradient(90deg,rgba(4,13,31,0.98),rgba(4,13,31,0.88)_50%,rgba(4,13,31,0.58))]" aria-hidden="true" />
          <div className="relative grid gap-12 p-8 md:p-12 lg:grid-cols-[1fr_390px] lg:items-center">
            <div className="max-w-5xl">
              <p className="glass-panel inline-flex items-center gap-3 rounded-lg px-5 py-3 text-lg font-black text-white">
                <Clock3 className="h-6 w-6 text-red-300" aria-hidden="true" />
                שירות חירום 24/6
              </p>
              <h2 className="cool-heading mt-7 text-5xl font-black leading-[1.02] md:text-7xl">
                {title}
              </h2>
              <p className="mt-7 max-w-4xl text-2xl leading-10 text-blue-100">{text}</p>
              <div className="mt-10 hidden flex-col gap-4 sm:flex sm:flex-row">
                <PhoneButton label="חייג עכשיו לשירות מהיר" className="min-h-[72px] w-full px-6 text-lg sm:w-auto sm:px-10 sm:text-xl" />
                <WhatsAppButton className="min-h-[72px] w-full px-6 text-lg !bg-white/95 !text-blue-950 hover:!bg-white sm:w-auto sm:px-10 sm:text-xl" />
              </div>
            </div>

            <div className="glass-panel rounded-lg p-5">
              {[
                { title: "תיאום מהיר", text: "שואלים את השאלות הנכונות כבר בשיחה כדי לא להגיע בלי הציוד המתאים.", icon: Clock3 },
                { title: "ביובית וציוד שטח", text: "שאיבות, שטיפה בלחץ, צילום קווים ואיתור נזילות לפי מה שמתגלה בשטח.", icon: Truck },
                { title: "שירות מסודר", text: "מסבירים מה עושים, מטפלים בתקלה ובודקים זרימה או נזילה לפני סיום.", icon: ShieldCheck },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4 border-b border-white/10 py-5 last:border-b-0">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-white text-blue-950">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="cool-subheading text-2xl font-black">{item.title}</h3>
                      <p className="mt-1 text-lg leading-8 text-blue-100">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
