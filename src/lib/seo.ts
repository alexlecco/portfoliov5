import type { Metadata } from "next";
import { profile } from "@/content/profile";
import type { Locale } from "@/content/types";
import { getDictionary } from "@/i18n";
import { siteUrl } from "./site";

export function buildMetadata(locale: Locale): Metadata {
  const dictionary = getDictionary(locale);
  const path = locale === "es" ? "/es/" : "/";
  const url = `${siteUrl}${path}`;

  return {
    metadataBase: new URL(siteUrl),
    title: dictionary.meta.title,
    description: dictionary.meta.description,
    applicationName: profile.name,
    authors: [{ name: profile.name, url: siteUrl }],
    creator: profile.name,
    publisher: profile.name,
    category: "technology",
    alternates: {
      canonical: url,
      languages: {
        en: `${siteUrl}/`,
        es: `${siteUrl}/es/`,
      },
    },
    openGraph: {
      type: "website",
      url,
      siteName: profile.name,
      title: dictionary.meta.title,
      description: dictionary.meta.description,
      locale: locale === "es" ? "es_AR" : "en_US",
      alternateLocale: locale === "es" ? "en_US" : "es_AR",
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: dictionary.meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dictionary.meta.title,
      description: dictionary.meta.description,
      images: ["/og.png"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
