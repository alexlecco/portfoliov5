import Link from "next/link";
import { BrandMark } from "@/components/brand/MonogramMark";
import { LocaleToggle } from "@/components/i18n/LocaleToggle";
import { SectionNav } from "@/components/layout/SectionNav";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { profile } from "@/content/profile";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/i18n";

export function SiteHeader({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary;
}) {
  const homeHref = locale === "es" ? "/es/" : "/";

  return (
    <header className="site-header sticky top-0 z-50 border-b border-line backdrop-blur-md">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 lg:flex lg:h-16 lg:gap-6">
          <Link
            href={homeHref}
            className="flex items-center gap-2.5 py-3 sm:gap-3 lg:py-0"
            aria-label={profile.name}
          >
            <BrandMark className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
            <span className="whitespace-nowrap font-display text-base font-bold tracking-[-0.03em] sm:text-lg">
              {profile.name}
            </span>
          </Link>

          <div className="order-3 col-span-2 -mx-5 border-t border-line sm:-mx-8 lg:order-none lg:col-span-1 lg:mx-0 lg:flex-1 lg:border-t-0">
            <SectionNav t={t} />
          </div>

          <div className="order-2 flex items-center justify-self-end gap-2 lg:order-none">
            <LocaleToggle locale={locale} t={t} />
            <ThemeToggle t={t} />
          </div>
        </div>
      </div>
    </header>
  );
}
