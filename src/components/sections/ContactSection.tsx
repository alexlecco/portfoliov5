import { ContactFallback } from "@/components/contact/ContactFallback";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmail } from "@/components/contact/CopyEmail";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { SectionHeading } from "@/components/sections/SectionHeading";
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
      className="scroll-mt-28 border-t border-line pt-14 lg:pt-20"
    >
      <SectionHeading
        id="contact-title"
        title={t.contact.title}
        intro={t.contact.intro}
      />

      <div className="contact-panel mt-12 rounded-[1.75rem] p-5 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <p className="text-sm font-semibold text-muted">
              {t.contact.emailLabel}
            </p>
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
            />

            <dl className="mt-8 space-y-3 border-t border-contact-line pt-5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">{t.contact.locationLabel}</dt>
                <dd className="font-medium">{profile.location[locale]}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">{t.contact.timezoneLabel}</dt>
                <dd className="font-medium">{profile.timezone}</dd>
              </div>
            </dl>

            <div className="mt-8">
              <p className="text-sm font-semibold text-muted">
                {t.contact.socialsLabel}
              </p>
              <SocialLinks t={t} className="mt-3" />
            </div>
          </div>

          <div>
            {formspreeFormId ? (
              <ContactForm formId={formspreeFormId} t={t} />
            ) : (
              <ContactFallback email={profile.email} t={t} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
