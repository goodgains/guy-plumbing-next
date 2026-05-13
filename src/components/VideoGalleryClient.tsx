"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ExternalLink, Filter, Film, Play, X } from "lucide-react";
import type { VideoCategorySlug, VideoItem } from "@/data/videos";
import {
  getVideoCategory,
  videoCategories,
  youtubeEmbedUrl,
  youtubeThumbnail,
  youtubeWatchUrl,
} from "@/data/videos";

type VideoGalleryClientProps = {
  videos: VideoItem[];
  title: string;
  eyebrow?: string;
  description?: string;
  showFilters?: boolean;
  compact?: boolean;
};

type GalleryFilter = "all" | VideoCategorySlug;

export function VideoGalleryClient({
  videos,
  title,
  eyebrow = "וידאו מהשטח",
  description,
  showFilters = true,
  compact = false,
}: VideoGalleryClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryFilter>("all");
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const filteredVideos = useMemo(() => {
    if (selectedCategory === "all") {
      return videos;
    }

    return videos.filter((video) => video.category === selectedCategory);
  }, [selectedCategory, videos]);

  return (
    <section className={`cinematic-section relative overflow-hidden text-white ${compact ? "py-16 md:py-20" : "py-20 md:py-28"}`}>
      <div className="absolute inset-0 soft-grid opacity-20" aria-hidden="true" />
      <div className="absolute -right-28 top-24 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" aria-hidden="true" />
      <div className="absolute -left-28 bottom-20 h-96 w-96 rounded-full bg-red-600/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4">
        <div className={`grid gap-8 ${compact ? "lg:grid-cols-[0.85fr_1.15fr] lg:items-end" : "lg:grid-cols-[0.72fr_1.28fr] lg:items-end"}`}>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-200/20 bg-sky-300/[0.08] px-4 py-2 text-sm font-black text-sky-200 shadow-lg shadow-sky-950/20">
              <Film className="h-4 w-4" aria-hidden="true" />
              {eyebrow}
            </span>
            <h2 className="cool-heading mt-5 max-w-3xl text-4xl font-black leading-[1.08] md:text-6xl">
              {title}
            </h2>
            {description ? <p className="mt-5 max-w-3xl text-xl leading-9 text-blue-100">{description}</p> : null}
          </div>

          {showFilters ? (
            <div className="glass-panel rounded-lg p-3">
              <div className="mb-3 flex items-center gap-2 px-2 text-sm font-black text-blue-100">
                <Filter className="h-4 w-4 text-sky-200" aria-hidden="true" />
                סינון לפי סוג עבודה
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className={`rounded-lg px-4 py-3 text-sm font-black transition ${
                    selectedCategory === "all"
                      ? "bg-red-600 text-white shadow-lg shadow-red-950/30"
                      : "bg-white/[0.07] text-blue-100 hover:bg-white/12 hover:text-white"
                  }`}
                >
                  הכל
                </button>
                {videoCategories.map((category) => (
                  <button
                    key={category.slug}
                    type="button"
                    onClick={() => setSelectedCategory(category.slug)}
                    className={`rounded-lg px-4 py-3 text-sm font-black transition ${
                      selectedCategory === category.slug
                        ? "bg-red-600 text-white shadow-lg shadow-red-950/30"
                        : "bg-white/[0.07] text-blue-100 hover:bg-white/12 hover:text-white"
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className={`mt-10 grid gap-5 ${compact ? "md:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {filteredVideos.map((video, index) => {
            const category = getVideoCategory(video.category);

            return (
              <article
                key={video.slug}
                className={`group dark-card overflow-hidden rounded-lg transition duration-300 hover:-translate-y-1 hover:border-sky-300/35 hover:shadow-2xl hover:shadow-sky-950/20 ${
                  !compact && index === 0 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="relative block aspect-video w-full overflow-hidden text-right"
                  aria-label={`נגן סרטון: ${video.title}`}
                >
                  <Image
                    src={youtubeThumbnail(video.youtubeId)}
                    alt={video.title}
                    fill
                    sizes={compact ? "(min-width: 768px) 33vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
                    className="object-cover brightness-[0.74] contrast-[1.18] saturate-[1.08] transition duration-500 group-hover:scale-105 group-hover:brightness-[0.86]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020914] via-[#020914]/18 to-transparent" aria-hidden="true" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_35%,rgba(125,211,252,0.16),transparent_38%)] opacity-0 transition group-hover:opacity-100" aria-hidden="true" />
                  <span className="absolute bottom-5 right-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-2xl shadow-red-950/40 transition group-hover:scale-105">
                    <Play className="h-6 w-6 fill-current" aria-hidden="true" />
                  </span>
                  {category ? (
                    <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-xs font-black text-sky-100 backdrop-blur">
                      {category.label}
                    </span>
                  ) : null}
                </button>

                <div className="p-6">
                  <h3 className="cool-subheading text-2xl font-black leading-tight">{video.title}</h3>
                  <p className="mt-3 min-h-[4.5rem] text-base leading-7 text-blue-100">{video.description}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-sky-200/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveVideo(video)}
                      className="inline-flex items-center gap-2 text-sm font-black text-sky-200 transition hover:text-white"
                    >
                      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      צפה בסרטון
                    </button>
                    <a
                      href={youtubeWatchUrl(video.youtubeId)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-black text-blue-200 transition hover:text-white"
                    >
                      YouTube
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeVideo ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020914]/88 p-4 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-lg border border-sky-200/20 bg-[#071226] shadow-2xl shadow-black/60"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 p-4">
              <div>
                <p className="text-sm font-black text-sky-200">{getVideoCategory(activeVideo.category)?.label}</p>
                <h3 className="mt-1 text-xl font-black text-white md:text-2xl">{activeVideo.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-red-600"
                aria-label="סגור סרטון"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              <iframe
                className="h-full w-full"
                src={`${youtubeEmbedUrl(activeVideo.youtubeId)}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-3xl text-base leading-7 text-blue-100">{activeVideo.description}</p>
              <a
                href={youtubeWatchUrl(activeVideo.youtubeId)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-black text-blue-950 transition hover:bg-sky-100"
              >
                פתח ביוטיוב
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
