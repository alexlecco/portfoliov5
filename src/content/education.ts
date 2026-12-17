import type { EducationItem, LanguageItem } from "./types";

export const education: EducationItem[] = [
  {
    id: "utn-frt",
    degree: {
      en: "Systems Information Engineering",
      es: "Ingeniería en Sistemas de Información",
    },
    institution: {
      en: "Universidad Tecnológica Nacional (UTN), Facultad Regional Tucumán",
      es: "Universidad Tecnológica Nacional (UTN), Facultad Regional Tucumán",
    },
    status: {
      en: "In progress",
      es: "En curso",
    },
  },
];

export const languages: LanguageItem[] = [
  {
    id: "spanish",
    name: { en: "Spanish", es: "Español" },
    level: { en: "Native", es: "Nativo" },
  },
  {
    id: "english",
    name: { en: "English", es: "Inglés" },
    level: { en: "Upper-intermediate (B2)", es: "Intermedio alto (B2)" },
  },
];
