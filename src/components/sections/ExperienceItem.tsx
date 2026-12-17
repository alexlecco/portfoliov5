import { formatPeriod } from "@/lib/experience";
import { cn } from "@/lib/cn";
import type { Experience, Locale } from "@/content/types";
import type { Dictionary } from "@/i18n";

export function ExperienceItem({
  experience,
  locale,
  t,
  compact = false,
}: {
  experience: Experience;
  locale: Locale;
  t: Dictionary;
  compact?: boolean;
}) {
  const period = formatPeriod(
    experience.start,
    experience.end,
    locale,
    t.experience.present,
  );

  if (compact) {
    return (
      <li className="grid gap-1 border-t border-line py-4 sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-10">
        <span className="text-sm font-semibold tabular-nums text-muted">
          {period}
        </span>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="text-sm">
            <span className="font-semibold">{experience.role[locale]}</span>
            <span className="text-muted">
              {" · "}
              {experience.company}
              {experience.client ? ` (${experience.client})` : ""}
            </span>
          </p>
          <p className="text-xs font-semibold text-accent">
            {experience.domain[locale]}
          </p>
        </div>
      </li>
    );
  }

  return (
    <li className="grid gap-4 border-t border-line py-8 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-10 lg:py-10">
      <div className="flex items-center gap-2 text-sm font-semibold tabular-nums text-muted sm:items-start sm:pt-1">
        {experience.current ? (
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-accent"
          />
        ) : null}
        <span>{period}</span>
      </div>

      <div>
        <p className="text-sm font-semibold text-accent">
          {experience.domain[locale]}
        </p>
        <h3 className="mt-1.5 font-display text-[1.55rem] font-bold leading-tight tracking-[-0.025em]">
          {experience.role[locale]}
        </h3>
        <p className="mt-1.5 text-sm text-muted">
          <span className="font-semibold text-ink">{experience.company}</span>
          {experience.client ? (
            <>
              {" / "}
              <span>
                {t.experience.client}: {experience.client}
              </span>
            </>
          ) : null}
        </p>
        <p className="mt-0.5 text-sm text-muted">
          {t.experience[experience.workMode]}
          {experience.employmentType
            ? `, ${experience.employmentType[locale]}`
            : ""}
        </p>

        <ul className="mt-4 space-y-2 text-[0.97rem] leading-[1.68] text-muted">
          {experience.highlights[locale].map((highlight) => (
            <li key={highlight} className="flex gap-3">
              <span
                aria-hidden="true"
                className={cn(
                  "mt-[0.58em] h-1.5 w-1.5 shrink-0 rounded-full",
                  experience.current ? "bg-accent" : "bg-line",
                )}
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-2">
          {experience.stack.map((technology) => (
            <li key={technology} className="chip">
              {technology}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
