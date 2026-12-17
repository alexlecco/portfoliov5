import { FloorPlan } from "@/components/sections/FloorPlan";
import type { Locale, Project } from "@/content/types";
import type { Dictionary } from "@/i18n";

export function ProjectFeature({
  project,
  locale,
  t,
}: {
  project: Project;
  locale: Locale;
  t: Dictionary;
}) {
  return (
    <article className="project-panel mt-12 grid grid-cols-1 gap-8 overflow-hidden rounded-[1.75rem] p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center lg:gap-12">
      <div>
        <div className="flex flex-wrap items-center gap-3 text-sm text-deep-muted">
          <span className="inline-flex items-center gap-2 rounded-full bg-warm px-3 py-1 text-xs font-semibold text-warm-ink">
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-warm-ink"
            />
            {t.projects.status[project.status]}
          </span>
          <span className="font-medium tabular-nums">{project.year}</span>
        </div>

        <h3 className="mt-5 font-display text-[clamp(2.7rem,5.4vw,4.5rem)] font-extrabold leading-none tracking-[-0.055em] text-deep-ink">
          {project.title}
        </h3>

        <p className="mt-4 max-w-[52ch] leading-[1.68] text-deep-muted">
          {project.summary[locale]}
        </p>

        {project.casePoints ? (
          <ul className="mt-5 space-y-2 text-[0.97rem] leading-[1.6] text-deep-muted">
            {project.casePoints[locale].map((point) => (
              <li key={point} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-warm"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        ) : null}

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((technology) => (
            <li key={technology} className="chip">
              {technology}
            </li>
          ))}
        </ul>

        {project.note ? (
          <p className="mt-4 text-sm text-deep-muted">{project.note[locale]}</p>
        ) : null}

        {project.links && project.links.length > 0 ? (
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                >
                  {link.label[locale]}
                  <span className="sr-only"> ({t.a11y.opensInNewTab})</span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div
        aria-hidden="true"
        className="rounded-[1.25rem] border border-deep-line p-5 lg:p-6"
        style={{
          background: "color-mix(in srgb, var(--deep-ink) 6%, transparent)",
        }}
      >
        <FloorPlan />
      </div>
    </article>
  );
}
