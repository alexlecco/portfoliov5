import Link from "next/link";
import { InterfaceDuo } from "@/components/sections/InterfaceDuo";
import { profile } from "@/content/profile";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/i18n";

export function Hero({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary;
}) {
  return (
    <section
      id="profile"
      aria-labelledby="profile-title"
      className="scroll-mt-28"
    >
      <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
        <div>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-muted">
            <span className="inline-flex items-center gap-2 text-ink">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full bg-warm"
              />
              {profile.currently[locale]}
            </span>
            <Link href="#projects" className="link">
              {t.actions.seeProject}
            </Link>
          </p>

          <h1
            id="profile-title"
            className="mt-6 font-display text-[clamp(3.6rem,9vw,8rem)] font-extrabold leading-[0.82] tracking-[-0.065em]"
          >
            <span className="block">Alex</span>
            <span className="block">Villecco</span>
          </h1>

          <p className="mt-6 font-display text-[clamp(1.35rem,2.2vw,1.9rem)] font-medium leading-tight tracking-[-0.025em]">
            {profile.role[locale]}
          </p>

          <p className="mt-5 max-w-[58ch] text-[1.05rem] leading-[1.68] text-muted">
            {profile.heroSummary[locale]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#experience" className="button-primary">
              {t.actions.viewExperience}
            </a>
            <a
              href={profile.cv[locale]}
              download
              className="button-secondary"
            >
              {t.actions.downloadCv}
            </a>
          </div>

          <dl className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
            <div>
              <dt className="text-[0.78rem] font-semibold text-muted">
                {t.hero.facts.basedIn}
              </dt>
              <dd className="mt-1 text-[0.95rem] font-semibold">
                {profile.location[locale]}
              </dd>
            </div>
            <div>
              <dt className="text-[0.78rem] font-semibold text-muted">
                {t.hero.facts.timezone}
              </dt>
              <dd className="mt-1 text-[0.95rem] font-semibold">
                {profile.timezone}
              </dd>
            </div>
            <div>
              <dt className="text-[0.78rem] font-semibold text-muted">
                {t.hero.facts.experience}
              </dt>
              <dd className="mt-1 text-[0.95rem] font-semibold">
                {profile.years} {t.hero.facts.years}
              </dd>
            </div>
          </dl>
        </div>

        <div
          aria-hidden="true"
          className="hero-stage mx-auto w-full max-w-[520px] p-4 sm:p-6 lg:ml-auto lg:mr-0"
        >
          <InterfaceDuo className="h-auto w-full" />
        </div>
      </div>
    </section>
  );
}
