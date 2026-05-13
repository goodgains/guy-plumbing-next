import { getVideosForBlogSlug, getVideosForServices } from "@/data/videos";
import { VideoGalleryClient } from "./VideoGalleryClient";

type RelatedVideosProps = {
  blogSlug?: string;
  serviceSlugs?: string[];
  title?: string;
  description?: string;
};

export function RelatedVideos({
  blogSlug,
  serviceSlugs = [],
  title = "סרטונים מהשטח שממחישים את העבודה",
  description = "תיעוד אמיתי של אבחון, צילום, פתיחת סתימות ותיקוני צנרת, כדי להבין איך נראית עבודה מקצועית בפועל.",
}: RelatedVideosProps) {
  const relatedVideos = blogSlug
    ? getVideosForBlogSlug(blogSlug, serviceSlugs, 3)
    : getVideosForServices(serviceSlugs, 3);

  if (!relatedVideos.length) {
    return null;
  }

  return (
    <VideoGalleryClient
      videos={relatedVideos}
      eyebrow="וידאו רלוונטי"
      title={title}
      description={description}
      showFilters={false}
      compact
    />
  );
}
