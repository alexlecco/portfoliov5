"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/i18n";
import { cn } from "@/lib/cn";

export function LocaleToggle({
  locale,
  t,
  className,
}: {
  locale: Locale;
  t: Dictionary;
  className?: string;
}) {
  const hash = useSyncExternalStore(
    (onChange) => {
      window.addEventListener("hashchange", onChange);
      return () => window.removeEventListener("hashchange", onChange);
    },
    () => window.location.hash,
    () => "",
  );

  const enHref = hash ? `/${hash}` : "/";
  const esHref = hash ? `/es/${hash}` : "/es/";

  return (
    <div
      role="group"
      aria-label={t.locale.label}
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-paper p-0.5 text-xs font-semibold",
        className,
      )}
    >
      <Link
        href={enHref}
        hrefLang="en"
        lang="en"
        aria-label={`${t.locale.en} (EN)`}
        aria-current={locale === "en" ? "true" : undefined}
        className={cn(
          "rounded-full px-2.5 py-1.5 transition-colors",
          locale === "en"
            ? "bg-ink text-paper"
            : "text-muted hover:text-ink",
        )}
      >
        EN
      </Link>
      <Link
        href={esHref}
        hrefLang="es"
        lang="es"
        aria-label={`${t.locale.es} (ES)`}
        aria-current={locale === "es" ? "true" : undefined}
        className={cn(
          "rounded-full px-2.5 py-1.5 transition-colors",
          locale === "es"
            ? "bg-ink text-paper"
            : "text-muted hover:text-ink",
        )}
      >
        ES
      </Link>
    </div>
  );
}
