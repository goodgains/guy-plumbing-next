import type { Metadata } from "next";
import { business } from "@/data/business";

type SeoInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
};

export function absoluteUrl(path = "/") {
  return new URL(path, business.baseUrl).toString();
}

export function buildMetadata({
  title,
  description,
  path = "/",
  image = "/images/field/sewer-jetting-van.jpeg",
}: SeoInput): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: business.name,
      locale: "he_IL",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
