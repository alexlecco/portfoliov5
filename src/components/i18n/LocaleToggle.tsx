"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/i18n";
import { cn } from "@/lib/cn";

const SWITCH_KEY = "av-locale-switch";

export function LocaleToggle({
  locale,
  t,
  className,
}: {
  locale: Locale;
  t: Dictionary;
  className?: string;
}) {
  const liveRef = useRef<HTMLSpanElement>(null);
  const hash = useSyncExternalStore(
    (onChange) => {
      window.addEventListener("hashchange", onChange);
      return () => window.removeEventListener("hashchange", onChange);
    },
    () => window.location.hash,
    () => "",
  );

  useEffect(() => {
    let switched = false;
    try {
      switched = sessionStorage.getItem(SWITCH_KEY) === "1";
      sessionStorage.removeItem(SWITCH_KEY);
    } catch {
      switched = false;
    }

    if (!switched) return;

    if (liveRef.current) liveRef.current.textContent = t.locale.switched;

    const id = window.location.hash.slice(1);
    if (!id) return;

    const target = document.getElementById(id);
    if (!target) return;

    const previous = target.getAttribute("tabindex");
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });

    const restore = () => {
      if (previous === null) target.removeAttribute("tabindex");
      else target.setAttribute("tabindex", previous);
      target.removeEventListener("blur", restore);
    };
    target.addEventListener("blur", restore);
  }, [t.locale.switched]);

  function rememberSwitch() {
    try {
      sessionStorage.setItem(SWITCH_KEY, "1");
    } catch {
      // Storage unavailable: the locale switch still works, just without focus restore.
    }
  }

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
        onClick={rememberSwitch}
        aria-label={`${t.locale.en} (EN)`}
        aria-current={locale === "en" ? "true" : undefined}
        className={cn(
          "inline-flex h-10 items-center rounded-full px-2.5 transition-colors",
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
        onClick={rememberSwitch}
        aria-label={`${t.locale.es} (ES)`}
        aria-current={locale === "es" ? "true" : undefined}
        className={cn(
          "inline-flex h-10 items-center rounded-full px-2.5 transition-colors",
          locale === "es"
            ? "bg-ink text-paper"
            : "text-muted hover:text-ink",
        )}
      >
        ES
      </Link>
      <span ref={liveRef} aria-live="polite" className="sr-only" />
    </div>
  );
}
