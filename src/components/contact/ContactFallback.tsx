import type { Dictionary } from "@/i18n";

export function ContactFallback({
  email,
  t,
}: {
  email: string;
  t: Dictionary;
}) {
  return (
    <div className="border-t border-contact-line pt-6">
      <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">
        {t.contact.form.fallbackTitle}
      </h3>
      <p className="mt-2 leading-relaxed text-muted">
        {t.contact.form.fallbackBody}
      </p>
      <a href={`mailto:${email}`} className="button-primary mt-6">
        {t.contact.form.fallbackCta}
      </a>
    </div>
  );
}
