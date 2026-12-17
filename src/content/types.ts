export type Locale = "en" | "es";

export type Localized<T> = Record<Locale, T>;
export type LocalizedText = Localized<string>;
export type LocalizedList = Localized<string[]>;

export interface DatePoint {
  year: number;
  month?: number;
}

export interface Experience {
  id: string;
  company: string;
  client?: string;
  domain: LocalizedText;
  role: LocalizedText;
  start: DatePoint;
  end: DatePoint | "present";
  workMode: "remote" | "hybrid" | "onsite";
  employmentType?: LocalizedText;
  stack: string[];
  highlights: LocalizedList;
  url?: string;
  current?: boolean;
}

export type ProjectStatus = "live" | "in-progress" | "archived";

export interface Project {
  slug: string;
  title: string;
  summary: LocalizedText;
  status: ProjectStatus;
  year: number;
  stack: string[];
  casePoints?: LocalizedList;
  note?: LocalizedText;
  links?: { label: LocalizedText; href: string }[];
}

export interface SkillGroup {
  id: string;
  label: LocalizedText;
  items: LocalizedList;
}

export interface EducationItem {
  id: string;
  degree: LocalizedText;
  institution: LocalizedText;
  status: LocalizedText;
}

export interface LanguageItem {
  id: string;
  name: LocalizedText;
  level: LocalizedText;
}
