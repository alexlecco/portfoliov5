import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { Hero } from "@/components/sections/Hero";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import type { Locale } from "@/content/types";
import { getDictionary } from "@/i18n";

export function PortfolioPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} t={t} />
      <ExperienceSection locale={locale} t={t} />
      <ProjectsSection locale={locale} t={t} />
      <ContactSection locale={locale} t={t} />
    </>
  );
}
