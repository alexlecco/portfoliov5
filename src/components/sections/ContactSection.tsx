import { ContactFallback } from "@/components/contact/ContactFallback";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmail } from "@/components/contact/CopyEmail";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { DownloadIcon } from "@/components/ui/icons";
import { profile } from "@/content/profile";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/i18n";
import { formspreeFormId } from "@/lib/site";

export function ContactSection({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary;
}) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-line pt-14 lg:pt-20"
    >
      <SectionHeading
        id="contact-title"
        title={t.contact.title}
        intro={t.contact.intro}
      />

      <div className="contact-panel mt-12 rounded-[1.75rem] p-5 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-muted">
              {t.contact.emailLabel}
            </h3>
            <a
              href={`mailto:${profile.email}`}
              className="link mt-2 block break-words font-display text-[clamp(1.3rem,3.2vw,2.6rem)] font-bold leading-[1.08] tracking-[-0.035em]"
            >
              {profile.email}
            </a>

            <CopyEmail
              email={profile.email}
              copyLabel={t.actions.copyEmail}
              copiedLabel={t.actions.copied}
              failedLabel={t.actions.copyFailed}
            />

            <div className="mt-6">
              <a
                href={profile.cv[locale]}
                download
                className="button-secondary"
              >
                <DownloadIcon className="mr-2 h-4 w-4" />
                {t.actions.downloadCv} (PDF)
              </a>
            </div>

            <div className="mt-8">
              <p className="text-sm font-semibold text-muted">
                {t.contact.socialsLabel}
              </p>
              <SocialLinks t={t} className="mt-2" />
            </div>
          </div>

          <div>
            {formspreeFormId ? (
              <ContactForm
                formId={formspreeFormId}
                t={t}
                email={profile.email}
              />
            ) : (
              <ContactFallback t={t} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
