import { BrandMark } from "@/components/brand/MonogramMark";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { profile } from "@/content/profile";
import type { Dictionary } from "@/i18n";

export function SiteFooter({ t }: { t: Dictionary }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <BrandMark className="h-8 w-8 shrink-0" />
          <div>
            <p className="text-sm font-semibold">{profile.name}</p>
            <p className="mt-0.5 text-xs text-muted">
              © {year} {profile.name}. {t.footer.rights} {t.footer.builtWith}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <SocialLinks t={t} />
          <a
            href="#profile"
            className="text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            {t.actions.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
