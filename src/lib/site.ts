const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://alexvillecco.dev";

export const siteUrl = rawSiteUrl.replace(/\/+$/, "");

export const formspreeFormId =
  process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID ?? "";
