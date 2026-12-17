import type { ReactNode } from "react";
import "@/app/globals.css";
import { SiteShell } from "@/components/layout/SiteShell";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import type { Locale } from "@/content/types";
import { getDictionary } from "@/i18n";
import { bricolage, instrument } from "@/lib/fonts";
import { personJsonLd } from "@/lib/jsonld";

export function RootDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const t = getDictionary(locale);

  return (
    <html
      lang={locale}
      suppressHydrationWarning
      className={`${bricolage.variable} ${instrument.variable}`}
    >
      <body>
        <ThemeProvider>
          <SiteShell locale={locale} t={t}>
            {children}
          </SiteShell>
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(locale)) }}
        />
      </body>
    </html>
  );
}
