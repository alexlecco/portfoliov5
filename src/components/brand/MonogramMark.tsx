import { cn } from "@/lib/cn";

export function MonogramMark({
  className,
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      fill="none"
      className={cn(animated && "monogram-animated", className)}
    >
      <path
        className="monogram-path"
        pathLength={1}
        d="M13 84 L33 16 L53 84"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        className="monogram-path"
        pathLength={1}
        d="M50 16 L70 84 L90 16"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        className="monogram-path"
        pathLength={1}
        d="M22 62 H44"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "brand-mark inline-flex items-center justify-center",
        className,
      )}
    >
      <MonogramMark className="h-6 w-6" />
    </span>
  );
}
