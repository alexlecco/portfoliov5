import type { LocalizedText } from "./types";

export const profile = {
  name: "Alex Villecco",
  role: {
    en: "Senior Software Engineer, Web & Mobile",
    es: "Ingeniero de Software Senior, Web & Mobile",
  } satisfies LocalizedText,
  heroSummary: {
    en: "I build and ship web and mobile products for fintech, banking, streaming and healthcare. Eight years of hands-on work with React, React Native, TypeScript and Next.js, from design systems to production releases.",
    es: "Desarrollo y lanzo productos web y móviles para fintech, banca, streaming y salud. Ocho años de trabajo práctico con React, React Native, TypeScript y Next.js, desde sistemas de diseño hasta lanzamientos en producción.",
  } satisfies LocalizedText,
  summary: {
    en: "Senior Software Engineer with 8 years building and shipping web and mobile products for fintech, banking, streaming and healthcare companies. Deep hands-on expertise in React, React Native, TypeScript and Next.js, with production work on high-traffic consumer apps (Personal Pay digital wallet, Flow streaming), regulated banking products (Openbank, Banco de Córdoba) and multi-brand platforms (Disney, Seven Parks). Led the creation of a design system adopted across squads, mentored other developers, and currently own a SaaS product end to end as founder. Comfortable owning delivery from technical discovery and architecture through release, monitoring and iteration.",
    es: "Ingeniero de Software Senior con 8 años de experiencia desarrollando y lanzando productos web y móviles para empresas de fintech, banca, streaming y salud. Amplia experiencia práctica en React, React Native, TypeScript y Next.js, trabajando en producción sobre aplicaciones de alto tráfico (billetera digital Personal Pay, plataforma de streaming Flow), productos bancarios regulados (Openbank, Banco de Córdoba) y plataformas multimarca (Disney, Seven Parks). Lideré la creación de un sistema de diseño adoptado por múltiples squads, mentoreé otros desarrolladores y actualmente lidero de punta a punta un producto SaaS como fundador, abarcando desde el descubrimiento técnico y la arquitectura hasta el despliegue, monitoreo e iteración.",
  } satisfies LocalizedText,
  location: {
    en: "Tucumán, Argentina",
    es: "Tucumán, Argentina",
  } satisfies LocalizedText,
  timezone: "UTC−3",
  years: 8,
  email: "alexlecco24@gmail.com",
  socials: {
    github: "https://github.com/alexlecco",
    linkedin: "https://www.linkedin.com/in/alex-villecco",
  },
  currently: {
    en: "Building Conto, a hospitality SaaS.",
    es: "Construyendo Conto, un SaaS para gastronomía.",
  } satisfies LocalizedText,
  cv: {
    en: "/cv/Alex-Villecco-CV-EN.pdf",
    es: "/cv/Alex-Villecco-CV-ES.pdf",
  } satisfies LocalizedText,
};
