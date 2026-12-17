import type { SkillGroup } from "./types";

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: { en: "Languages", es: "Lenguajes" },
    items: {
      en: ["TypeScript", "JavaScript (ES6+)", "SQL", "HTML5", "CSS3"],
      es: ["TypeScript", "JavaScript (ES6+)", "SQL", "HTML5", "CSS3"],
    },
  },
  {
    id: "frontend",
    label: { en: "Frontend", es: "Frontend" },
    items: {
      en: [
        "React 18",
        "Next.js",
        "Redux Toolkit",
        "Zustand",
        "Hooks",
        "Context API",
        "Tailwind CSS",
        "Sass/BEM",
        "Bootstrap",
        "Ant Design",
        "Responsive design",
        "Web performance",
        "Accessibility (WCAG)",
      ],
      es: [
        "React 18",
        "Next.js",
        "Redux Toolkit",
        "Zustand",
        "Hooks",
        "Context API",
        "Tailwind CSS",
        "Sass/BEM",
        "Bootstrap",
        "Ant Design",
        "Diseño responsivo",
        "Rendimiento web",
        "Accesibilidad (WCAG)",
      ],
    },
  },
  {
    id: "mobile",
    label: { en: "Mobile", es: "Mobile" },
    items: {
      en: [
        "React Native",
        "Expo",
        "React Navigation",
        "NativeBase",
        "Geolocation & maps",
        "App Store / Google Play release cycles",
      ],
      es: [
        "React Native",
        "Expo",
        "React Navigation",
        "NativeBase",
        "Geolocalización y mapas",
        "Ciclos de publicación en App Store / Google Play",
      ],
    },
  },
  {
    id: "backend",
    label: { en: "Backend & APIs", es: "Backend y APIs" },
    items: {
      en: ["Node.js", "Express", "REST APIs", "GraphQL", "Ruby on Rails", "Auth0", "Supabase"],
      es: ["Node.js", "Express", "APIs REST", "GraphQL", "Ruby on Rails", "Auth0", "Supabase"],
    },
  },
  {
    id: "data",
    label: { en: "Data", es: "Datos" },
    items: {
      en: ["PostgreSQL", "MySQL", "MongoDB", "Firebase (Realtime Database, Auth, Storage)"],
      es: ["PostgreSQL", "MySQL", "MongoDB", "Firebase (Realtime Database, Auth, Storage)"],
    },
  },
  {
    id: "testing",
    label: { en: "Testing & quality", es: "Testing y calidad" },
    items: {
      en: ["Jest", "React Testing Library", "TDD", "Code review", "Debugging & profiling"],
      es: ["Jest", "React Testing Library", "TDD", "Revisión de código", "Debugging y profiling"],
    },
  },
  {
    id: "delivery",
    label: { en: "Delivery & tooling", es: "Entrega y herramientas" },
    items: {
      en: ["Git", "GitHub", "CI/CD", "Vercel", "Jira", "Scrum", "Figma", "GitHub Copilot", "OpenCode (AI-assisted development)"],
      es: ["Git", "GitHub", "CI/CD", "Vercel", "Jira", "Scrum", "Figma", "GitHub Copilot", "OpenCode (desarrollo asistido por IA)"],
    },
  },
];
