import { ExperienceItem } from "@/components/sections/ExperienceItem";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { education, languages } from "@/content/education";
import { experiences } from "@/content/experience";
import { profile } from "@/content/profile";
import { skillGroups } from "@/content/skills";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/i18n";
import { sortExperiences } from "@/lib/experience";

export function ExperienceSection({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary;
}) {
  const ordered = sortExperiences(experiences);

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-28 border-t border-line pt-14 lg:pt-20"
    >
      <SectionHeading
        id="experience-title"
        title={t.experience.title}
        intro={profile.summary[locale]}
      />

      <ol className="mt-12">
        {ordered.map((experience) => (
          <ExperienceItem
            key={experience.id}
            experience={experience}
            locale={locale}
            t={t}
          />
        ))}
      </ol>

      <div className="mt-10">
        <a
          href={profile.cv[locale]}
          download
          className="button-secondary"
        >
          {t.experience.downloadCv}
        </a>
      </div>

      <div className="mt-14 grid gap-10 border-t border-line pt-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <div className="rounded-[1.5rem] bg-surface p-6 sm:p-8">
          <h3 className="font-display text-[1.9rem] font-bold tracking-[-0.03em]">
            {t.experience.skills}
          </h3>
          <dl className="mt-5">
            {skillGroups.map((group) => (
              <div
                key={group.id}
                className="grid gap-1 border-b border-line py-4 last:border-b-0 last:pb-0 sm:grid-cols-[130px_minmax(0,1fr)] sm:gap-4"
              >
                <dt className="text-sm font-semibold">
                  {group.label[locale]}
                </dt>
                <dd className="text-sm leading-[1.65] text-muted">
                  {group.items[locale].join(", ")}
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
