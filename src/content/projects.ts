import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "conto",
    title: "Conto",
    summary: {
      en: "An MVP for restaurants and venues, from product definition and data model to UI and deployment. Built for venue staff and managers.",
      es: "Un MVP para gastronomía y locales, desde la definición de producto y el modelo de datos hasta la UI y el despliegue. Pensado para el personal y los gerentes de locales.",
    },
    status: "in-progress",
    year: 2026,
    stack: ["Next.js", "React", "TypeScript", "Supabase"],
    casePoints: {
      en: [
        "Product definition, information architecture and data model.",
        "Role-based access for venue staff and managers.",
        "Next.js and Supabase MVP built end to end, from UI to deployment.",
      ],
      es: [
        "Definición de producto, arquitectura de información y modelo de datos.",
        "Control de acceso basado en roles para personal y gerentes de locales.",
        "MVP con Next.js y Supabase construido de punta a punta, de la UI al despliegue.",
      ],
    },
    note: {
      en: "Private MVP; no public demo yet.",
      es: "MVP privado; todavía sin demo pública.",
    },
  },
];
