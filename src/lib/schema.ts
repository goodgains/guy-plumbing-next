import { business } from "@/data/business";
import type { BlogPost } from "@/data/blog-posts";
import type { FAQItem } from "@/data/services";
import type { SitePage } from "@/data/site-pages";
import { absoluteUrl } from "./seo";

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${business.baseUrl}/#business`,
    name: business.name,
    legalName: business.legalName,
    description: business.description,
    url: business.baseUrl,
    ...(business.phone ? { telephone: business.phone } : {}),
    areaServed: business.serviceAreas.map((area) => ({
      "@type": "AdministrativeArea",
      name: area,
    })),
    address: {
      "@type": "PostalAddress",
      addressCountry: business.address.addressCountry,
      addressRegion: business.address.addressRegion,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    ...(business.phone
      ? {
          contactPoint: {
            "@type": "ContactPoint",
            telephone: business.phone,
            contactType: "customer service",
            availableLanguage: ["he"],
          },
        }
      : {}),
  };
}

export function serviceSchema(page: SitePage) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.serviceName ?? page.title,
    description: page.description,
    url: absoluteUrl(`/${page.slug}`),
    provider: {
      "@id": `${business.baseUrl}/#business`,
    },
    areaServed: page.cityName
      ? {
          "@type": "City",
          name: page.cityName,
        }
      : business.serviceAreas.map((area) => ({
          "@type": "AdministrativeArea",
          name: area,
        })),
    serviceType: page.serviceName ?? page.title,
  };
}

export function faqSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    image: absoluteUrl(post.image),
    datePublished: post.date,
    dateModified: post.updated,
    inLanguage: "he-IL",
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    author: {
      "@type": "Organization",
      name: business.name,
      url: business.baseUrl,
    },
    publisher: {
      "@id": `${business.baseUrl}/#business`,
    },
  };
}
