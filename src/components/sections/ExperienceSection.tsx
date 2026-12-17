import { ExperienceItem } from "@/components/sections/ExperienceItem";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ChevronDownIcon } from "@/components/ui/icons";
import { education, languages } from "@/content/education";
import { experiences } from "@/content/experience";
import { profile } from "@/content/profile";
import { skillGroups } from "@/content/skills";
import type { Experience, Locale } from "@/content/types";
import type { Dictionary } from "@/i18n";
import { sortExperiences } from "@/lib/experience";

function rangeLabel(items: Experience[], currentYear: number): string {
  if (items.length === 0) return "";
  const startYears = items.map((item) => item.start.year);
  const endYears = items.map((item) =>
    item.end === "present" ? currentYear : item.end.year,
  );
  const min = Math.min(...startYears);
  const max = Math.max(...endYears);
  return min === max ? String(min) : `${min} – ${max}`;
}

export function ExperienceSection({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary;
}) {
  const ordered = sortExperiences(experiences);
  const currentYear = new Date().getFullYear();

  const recent = ordered.filter(
    (item) =>
      item.current || (item.end !== "present" && item.end.year >= 2024),
  );
  const earlier = ordered.filter(
    (item) => !recent.includes(item) && item.start.year >= 2018,
  );
  const earlyCareer = ordered.filter((item) => item.start.year < 2018);

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="border-t border-line pt-14 lg:pt-20"
    >
      <SectionHeading
        id="experience-title"
        title={t.experience.title}
        intro={profile.summary[locale]}
      />

      <ol className="mt-12">
        {recent.map((experience) => (
          <ExperienceItem
            key={experience.id}
            experience={experience}
            locale={locale}
            t={t}
          />
        ))}
      </ol>

      {earlier.length > 0 ? (
        <details className="disclosure border-t border-line">
          <summary className="flex min-h-14 items-center justify-between gap-4 py-3 text-sm font-semibold">
            <span>
              {t.experience.earlier}{" "}
              <span className="font-normal tabular-nums text-muted">
                {rangeLabel(earlier, currentYear)} · {earlier.length}{" "}
                {t.experience.roles}
              </span>
            </span>
            <ChevronDownIcon className="disclosure-icon h-4 w-4 shrink-0 text-muted" />
          </summary>
          <ol>
            {earlier.map((experience) => (
              <ExperienceItem
                key={experience.id}
                experience={experience}
                locale={locale}
                t={t}
              />
            ))}
          </ol>
        </details>
      ) : null}

      {earlyCareer.length > 0 ? (
        <details className="disclosure border-t border-line">
          <summary className="flex min-h-14 items-center justify-between gap-4 py-3 text-sm font-semibold">
            <span>
              {t.experience.earlyCareer}{" "}
              <span className="font-normal tabular-nums text-muted">
                {rangeLabel(earlyCareer, currentYear)} · {earlyCareer.length}{" "}
                {t.experience.roles}
              </span>
            </span>
            <ChevronDownIcon className="disclosure-icon h-4 w-4 shrink-0 text-muted" />
          </summary>
          <ol>
            {earlyCareer.map((experience) => (
              <ExperienceItem
                key={experience.id}
                experience={experience}
                locale={locale}
                t={t}
                compact
              />
            ))}
          </ol>
        </details>
      ) : null}

      <div className="mt-14 grid gap-10 border-t border-line pt-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <div className="skill-panel rounded-[1.5rem] bg-surface p-6 sm:p-8">
          <h3 className="font-display text-[1.9rem] font-bold tracking-[-0.03em]">
            {t.experience.skills}
          </h3>
          <dl className="mt-5">
            {skillGroups.map((group) => (
              <div
                key={group.id}
                className="grid gap-2 border-b border-line py-4 last:border-b-0 last:pb-0 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-4"
              >
                <dt className="pt-1 text-sm font-semibold">
                  {group.label[locale]}
                </dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {group.items[locale].map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-10">
          <div>
            <h3 className="font-display text-[1.9rem] font-bold tracking-[-0.03em]">
              {t.experience.education}
            </h3>
            {education.map((item) => (
              <div key={item.id} className="mt-4 border-t border-line pt-4">
                <p className="font-semibold">{item.degree[locale]}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  {item.institution[locale]}
                </p>
                <p className="mt-3 inline-flex rounded-full bg-warm px-3 py-1 text-xs font-semibold text-warm-ink">
                  {item.status[locale]}
                </p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="font-display text-[1.9rem] font-bold tracking-[-0.03em]">
              {t.experience.languages}
            </h3>
            <dl className="mt-4 border-t border-line">
              {languages.map((language) => (
                <div
                  key={language.id}
                  className="flex justify-between gap-4 border-b border-line py-3 text-sm"
                >
                  <dt className="font-medium">{language.name[locale]}</dt>
                  <dd className="text-muted">{language.level[locale]}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
