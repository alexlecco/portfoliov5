import type { Dictionary } from "@/i18n";

export function ContactFallback({ t }: { t: Dictionary }) {
  const copy = t.contact.form;

  return (
    <div className="border-t border-contact-line pt-6">
      <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">
        {copy.fallbackTitle}
      </h3>
      <p className="mt-2 max-w-[46ch] leading-relaxed text-muted">
        {copy.fallbackBody}
      </p>
      <div className="mt-5">
        <p className="text-sm font-semibold">{copy.fallbackListTitle}</p>
        <ul className="mt-2 space-y-1.5 text-sm text-muted">
          {copy.fallbackItems.map((item) => (
            <li key={item} className="flex gap-2.5">
              <span
                aria-hidden="true"
                className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-warm"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
