import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Camera,
  Droplets,
  Search,
  ShieldCheck,
  Siren,
  Truck,
  Waves,
  Wrench,
} from "lucide-react";
import type { Service, ServiceIcon } from "@/data/services";

const iconMap: Record<ServiceIcon, typeof Wrench> = {
  wrench: Wrench,
  truck: Truck,
  droplets: Droplets,
  search: Search,
  camera: Camera,
  waves: Waves,
  siren: Siren,
  shield: ShieldCheck,
};

function shortSummary(text: string) {
  const firstSentence = text.split(".")[0];
  return firstSentence.length > 116 ? `${firstSentence.slice(0, 116).trim()}...` : firstSentence;
}

export function ServiceCard({
  service,
  featured = false,
  className = "",
}: {
  service: Service;
  featured?: boolean;
  className?: string;
}) {
  const Icon = iconMap[service.icon];
  const summary = shortSummary(service.description);

  if (featured) {
    return (
      <article className={`group relative min-h-[620px] overflow-hidden rounded-lg bg-blue-950 text-white premium-shadow transition duration-500 hover:-translate-y-2 lg:col-span-2 ${className}`}>
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 1024px) 66vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,13,31,0.94),rgba(4,13,31,0.76)_46%,rgba(4,13,31,0.18))]" aria-hidden="true" />
        <div className="absolute inset-0 soft-grid opacity-35" aria-hidden="true" />

        <div className="relative flex min-h-[620px] max-w-3xl flex-col justify-end p-8 md:p-12">
          <p className="glass-panel inline-flex w-fit items-center gap-3 rounded-lg px-5 py-3 text-base font-black text-red-100">
            <Truck className="h-5 w-5" aria-hidden="true" />
            שירות דגל
          </p>
          <div className="mt-8 flex h-20 w-20 items-center justify-center rounded-lg bg-white text-blue-950 shadow-2xl shadow-blue-950/30">
            <Icon className="h-10 w-10" aria-hidden="true" />
          </div>
          <h3 className="mt-8 text-5xl font-black leading-tight text-white md:text-7xl">
            {service.shortTitle}
          </h3>
          <p className="mt-6 max-w-2xl text-2xl leading-10 text-blue-50">{summary}</p>

          <div className="mt-10 flex flex-wrap gap-3 text-base font-black text-blue-50">
            {service.highlights.slice(0, 4).map((highlight) => (
              <span key={highlight} className="glass-panel rounded-lg px-4 py-3">
                {highlight}
              </span>
            ))}
          </div>
          <Link
            href={`/${service.slug}`}
            className="mt-10 inline-flex min-h-16 w-fit items-center gap-3 rounded-lg bg-red-600 px-8 py-4 text-lg font-black text-white shadow-2xl shadow-red-950/25 transition hover:bg-red-700"
          >
            <span>לעמוד השירות</span>
            <ArrowLeft className="h-6 w-6 transition group-hover:-translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className={`group relative min-h-[480px] overflow-hidden rounded-lg bg-blue-950 text-white premium-shadow transition duration-500 hover:-translate-y-2 ${className}`}>
      <Image
        src={service.image}
        alt={service.imageAlt}
        fill
        sizes="(min-width: 1024px) 33vw, 100vw"
        className="object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,13,31,0.2),rgba(4,13,31,0.88)_58%,rgba(4,13,31,0.96))]" aria-hidden="true" />

      <div className="relative flex min-h-[480px] flex-col justify-end p-7 md:p-8">
        <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-white/95 text-blue-950 shadow-2xl shadow-blue-950/25">
          <Icon className="h-8 w-8" aria-hidden="true" />
        </div>
        <h3 className="mt-7 text-4xl font-black leading-tight text-white">{service.shortTitle}</h3>
        <p className="mt-4 text-xl leading-9 text-blue-100">{summary}</p>
        <div className="mt-7 flex flex-wrap gap-2 text-sm font-black text-blue-50">
          {service.highlights.slice(0, 2).map((highlight) => (
            <span key={highlight} className="rounded-lg bg-white/10 px-3 py-2 backdrop-blur">
              {highlight}
            </span>
          ))}
        </div>
        <Link
          href={`/${service.slug}`}
          className="mt-8 inline-flex min-h-14 w-fit items-center gap-3 rounded-lg bg-white px-6 py-3 text-base font-black text-blue-950 shadow-xl shadow-blue-950/25 transition hover:bg-blue-50"
        >
          <span>קרא עוד</span>
          <ArrowLeft className="h-5 w-5 transition group-hover:-translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
