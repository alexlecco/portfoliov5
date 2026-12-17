import { cn } from "@/lib/cn";

export function SectionHeading({
  id,
  title,
  intro,
  className,
}: {
  id: string;
  title: string;
  intro?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-12",
        className,
      )}
    >
      <h2
        id={id}
        className="font-display text-[clamp(2.6rem,5.2vw,4.3rem)] font-bold leading-[0.95] tracking-[-0.045em]"
      >
        {title}
      </h2>
      {intro ? (
        <p className="max-w-[62ch] text-[1.02rem] leading-[1.68] text-muted lg:justify-self-end">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
