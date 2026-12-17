import { profile } from "@/content/profile";
import type { Locale } from "@/content/types";
import { siteUrl } from "./site";

export function personJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role[locale],
    description: profile.summary[locale],
    url: siteUrl,
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tucumán",
      addressCountry: "AR",
    },
    sameAs: [profile.socials.github, profile.socials.linkedin],
    knowsLanguage: ["Spanish", "English"],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Universidad Tecnológica Nacional (UTN), Facultad Regional Tucumán",
    },
  };
}
