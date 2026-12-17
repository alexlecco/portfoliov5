import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/i18n";

export function SiteShell({
  locale,
  t,
  children,
}: {
  locale: Locale;
  t: Dictionary;
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh">
      <a href="#main" className="skip-link">
        {t.a11y.skipToContent}
      </a>
      <SiteHeader locale={locale} t={t} />
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-[1200px] px-5 pb-20 pt-10 sm:px-8 sm:pt-14 lg:pt-16"
      >
        {children}
      </main>
      <SiteFooter t={t} />
    </div>
  );
}
