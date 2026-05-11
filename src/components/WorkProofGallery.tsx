import Image from "next/image";
import { Camera, CheckCircle2, ShieldCheck } from "lucide-react";
import { getWorkImagesForServices } from "@/data/work-images";

type WorkProofGalleryProps = {
  serviceSlugs: string[];
};

const proofItems = [
  { label: "אבחון לפני פעולה", icon: Camera },
  { label: "ציוד מקצועי", icon: ShieldCheck },
  { label: "תיעוד ושקיפות", icon: CheckCircle2 },
];

export function WorkProofGallery({ serviceSlugs }: WorkProofGalleryProps) {
  const images = getWorkImagesForServices(serviceSlugs, 4);
  const [mainImage, ...supportImages] = images;

  if (!mainImage) {
    return null;
  }

  return (
    <section className="cinematic-section relative overflow-hidden py-24 text-white md:py-36">
      <div className="absolute inset-0 soft-grid opacity-20" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#061226] to-transparent" aria-hidden="true" />
      <div className="absolute -right-24 top-16 h-72 w-72 rounded-full bg-red-500/15 blur-3xl" aria-hidden="true" />
      <div className="absolute -left-24 bottom-10 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="lg:order-2 lg:pr-8">
          <p className="text-lg font-black text-red-600">תמונות מהשטח</p>
          <h2 className="cool-heading mt-4 max-w-4xl text-5xl font-black leading-[1.04] md:text-6xl">
            עבודה אמיתית, ציוד אמיתי ותיעוד שמרגישים כבר באתר
          </h2>
          <p className="mt-7 max-w-3xl text-2xl leading-10 text-blue-100">
            במקום להישען על תמונות כלליות, אנחנו מציגים עבודות, ציוד ואבחונים מהשטח: איתור נזילות,
            צילום קווי ביוב, טיפול בפיצוצי צנרת ושאיבות עם ציוד מתאים.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {proofItems.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.label} className="dark-card rounded-lg p-5">
                  <Icon className="h-7 w-7 text-red-300" aria-hidden="true" />
                  <p className="mt-4 text-lg font-black leading-7 text-white">{item.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative min-h-[680px] lg:order-1">
          <figure className="absolute right-0 top-0 w-[82%] overflow-hidden rounded-[2rem] bg-blue-950 shadow-2xl shadow-blue-950/25">
            <div className="relative aspect-[4/5]">
              <Image
                src={mainImage.src}
                alt={mainImage.alt}
                fill
                sizes="(min-width: 1024px) 48vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/10 to-transparent" aria-hidden="true" />
            </div>
            <figcaption className="absolute inset-x-0 bottom-0 p-7 text-white">
              <p className="inline-flex rounded-full bg-red-600 px-4 py-2 text-sm font-black">{mainImage.eyebrow}</p>
              <h3 className="mt-4 max-w-xl text-4xl font-black leading-tight">{mainImage.title}</h3>
            </figcaption>
          </figure>

          <div className="absolute bottom-0 left-0 grid w-[72%] gap-4 sm:grid-cols-2">
            {supportImages.slice(0, 2).map((image, index) => (
              <figure
                key={image.src}
                className={`overflow-hidden rounded-[1.5rem] bg-blue-950 shadow-2xl shadow-blue-950/20 ${
                  index === 1 ? "sm:-translate-y-12" : ""
                }`}
              >
                <div className="relative aspect-[4/5]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 18vw, 42vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-transparent to-transparent" aria-hidden="true" />
                </div>
                <figcaption className="-mt-20 relative p-5 text-white">
                  <p className="text-sm font-black text-red-200">{image.eyebrow}</p>
                  <h3 className="mt-2 text-2xl font-black leading-tight">{image.title}</h3>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
