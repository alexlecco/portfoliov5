import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "conto",
    title: "Conto",
    summary: {
      en: "An MVP for the hospitality sector, from product definition and data model to UI and deployment. Built for venue staff and managers.",
      es: "Un MVP para el sector gastronómico, desde la definición de producto y el modelo de datos hasta la UI y el despliegue. Pensado para el personal y los gerentes de locales.",
    },
    status: "in-progress",
    year: 2026,
    stack: ["Next.js", "React", "TypeScript", "Supabase"],
  },
];
