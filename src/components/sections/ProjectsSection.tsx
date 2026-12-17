import { ProjectFeature } from "@/components/sections/ProjectFeature";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { projects } from "@/content/projects";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/i18n";

export function ProjectsSection({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary;
}) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-t border-line pt-14 lg:pt-20"
    >
      <SectionHeading
        id="projects-title"
        title={t.projects.title}
        intro={t.projects.intro}
      />

      {projects.map((project) => (
        <ProjectFeature
          key={project.slug}
          project={project}
          locale={locale}
          t={t}
        />
      ))}

      <div className="mt-10 border-t border-line pt-8 sm:grid sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] sm:gap-12">
        <p className="text-sm font-semibold">{t.projects.emptyTitle}</p>
        <div className="mt-2 sm:mt-0">
          <p className="max-w-[58ch] leading-[1.68] text-muted">
            {t.projects.emptyBody}
          </p>
          <a
            href="#contact"
            className="link mt-3 inline-flex min-h-10 items-center text-sm font-semibold"
          >
            {t.projects.emptyCta}
          </a>
        </div>
      </div>
    </section>
  );
}
