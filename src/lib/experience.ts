import type { DatePoint, Experience, Locale } from "@/content/types";

function startTimestamp(point: DatePoint): number {
  return point.year * 100 + (point.month ?? 0);
}

function endTimestamp(end: DatePoint | "present"): number {
  if (end === "present") return Number.MAX_SAFE_INTEGER;
  return end.year * 100 + (end.month ?? 12);
}

export function sortExperiences(items: Experience[]): Experience[] {
  return [...items].sort((a, b) => {
    const byEnd = endTimestamp(b.end) - endTimestamp(a.end);
    if (byEnd !== 0) return byEnd;
    return startTimestamp(b.start) - startTimestamp(a.start);
  });
}

export function formatDatePoint(point: DatePoint, locale: Locale): string {
  if (point.month) {
    return new Intl.DateTimeFormat(locale === "es" ? "es-AR" : "en-US", {
      month: "short",
      year: "numeric",
    }).format(new Date(point.year, point.month - 1, 1));
  }

  return String(point.year);
}

export function formatPeriod(
  start: DatePoint,
  end: DatePoint | "present",
  locale: Locale,
  presentLabel: string,
): string {
  const startLabel = formatDatePoint(start, locale);

  if (end === "present") {
    return `${startLabel} – ${presentLabel}`;
  }

  const endLabel = formatDatePoint(end, locale);

  if (startLabel === endLabel) {
    return startLabel;
  }

  return `${startLabel} – ${endLabel}`;
}
