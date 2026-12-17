import { BrandMark } from "@/components/brand/MonogramMark";
import { LocaleToggle } from "@/components/i18n/LocaleToggle";
import { SectionNav } from "@/components/layout/SectionNav";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { DownloadIcon } from "@/components/ui/icons";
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
  return (
    <header className="site-header sticky top-0 z-50 border-b border-line backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center gap-2 px-4 sm:gap-3 sm:px-8 lg:h-16 lg:gap-6">
        <a
          href="#profile"
          className="flex shrink-0 items-center gap-2.5 sm:gap-3"
          aria-label={profile.name}
        >
          <BrandMark className="h-8 w-8 shrink-0" />
          <span className="hidden whitespace-nowrap font-display text-base font-bold tracking-[-0.03em] min-[420px]:inline sm:text-lg">
            {profile.name}
          </span>
        </a>

        <div className="min-w-0 flex-1 lg:flex lg:justify-center">
          <SectionNav t={t} />
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href={profile.cv[locale]}
            download
            aria-label={`${t.actions.downloadCv} (PDF)`}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-line bg-paper px-2.5 text-xs font-semibold text-ink transition-colors hover:border-ink lg:px-3.5"
          >
            <DownloadIcon className="h-4 w-4" />
            <span className="lg:hidden">CV</span>
            <span className="hidden lg:inline">{t.actions.downloadCv}</span>
          </a>
          <LocaleToggle locale={locale} t={t} />
          <ThemeToggle t={t} />
        </div>
      </div>
    </header>
  );
}
