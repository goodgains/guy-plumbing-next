import Image from "next/image";
import { Camera, Droplets, ShieldCheck, Truck } from "lucide-react";

const galleryItems = [
  {
    image: "/images/cinematic/pipe-camera-field-cinematic.png",
    alt: "ערכת צילום קווי ביוב בשטח",
    title: "צילום קווי ביוב",
  },
  {
    image: "/images/cinematic/tracer-gas-yard-cinematic.png",
    alt: "גלאי גז לאיתור נזילות מים",
    title: "איתור נזילות",
  },
  {
    image: "/images/cinematic/active-pipe-burst-cinematic.png",
    alt: "פיצוץ צנרת פעיל לפני תיקון",
    title: "פיצוצי צנרת",
  },
];

const proofItems = [
  { title: "מענה חירום", text: "זמינים לתקלות שלא יכולות לחכות", icon: Droplets },
  { title: "ציוד מתאים", text: "ביובית, מצלמות וכלי פתיחה לפי צורך", icon: Truck },
  { title: "בדיקה בסיום", text: "מוודאים זרימה ומסבירים מה נעשה", icon: ShieldCheck },
];

export function FieldWorkGallery() {
  return (
    <section className="relative overflow-hidden bg-[#061226] py-24 text-white md:py-36">
      <div className="absolute inset-0 soft-grid opacity-35" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#061226] to-transparent" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="min-w-0">
          <p className="text-lg font-black text-red-300">תמונות מהשטח</p>
          <h2 className="mt-4 text-5xl font-black leading-[1.04] text-white md:text-7xl">
            זה לא רק אתר יפה. יש פה צוות, ציוד ועבודה אמיתית
          </h2>
          <p className="mt-7 max-w-3xl text-2xl leading-10 text-blue-100">
            השפה הוויזואלית נשענת על עבודה אמיתית: ביובית, צילום קווים, איתור נזילות וטיפול בתקלות חירום בשטח.
          </p>

          <div className="mt-12 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {proofItems.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="glass-panel flex gap-4 rounded-lg p-5">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-white text-blue-950">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-black text-white">{item.title}</h3>
                    <p className="mt-1 text-lg leading-8 text-blue-100">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative min-h-[680px]">
          <figure className="absolute inset-x-0 top-0 overflow-hidden rounded-lg premium-shadow lg:left-10 lg:right-auto lg:w-[78%]">
            <div className="relative aspect-[4/5]">
              <Image
                src="/images/cinematic/sewer-van-rain-close.png"
                alt="משאית ביובית מקצועית"
                fill
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/15 to-transparent" aria-hidden="true" />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 p-7">
              <p className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-base font-black">
                <Camera className="h-5 w-5" aria-hidden="true" />
                ציוד שטח אמיתי
              </p>
              <h3 className="mt-4 text-4xl font-black leading-tight">
                מגיעים עם הכלים הנכונים לתקלה
              </h3>
            </figcaption>
          </figure>

          <div className="absolute bottom-0 right-0 grid w-full max-w-[560px] gap-4 sm:grid-cols-3 lg:right-auto lg:left-0">
            {galleryItems.map((item, index) => (
              <figure
                key={item.title}
                className={`glass-panel overflow-hidden rounded-lg ${index === 1 ? "sm:-translate-y-10" : ""}`}
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 14vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/85 to-transparent" aria-hidden="true" />
                </div>
                <figcaption className="-mt-16 relative p-4">
                  <h3 className="text-xl font-black text-white">{item.title}</h3>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
