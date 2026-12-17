import type { Experience } from "./types";

export const experiences: Experience[] = [
  {
    id: "conto",
    company: "Conto",
    domain: {
      en: "Restaurant & venue SaaS",
      es: "SaaS para gastronomía y locales",
    },
    role: {
      en: "Founder & Developer",
      es: "Fundador y Desarrollador",
    },
    start: { year: 2026, month: 7 },
    end: "present",
    workMode: "remote",
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL"],
    highlights: {
      en: [
        "Building an MVP for restaurants and venues end to end: product definition, information architecture, data model, UI and deployment.",
        "Designed the data model and role-based access for venue staff and managers, then implemented the screens and flows on top of it.",
        "Use AI-assisted development (OpenCode, GitHub Copilot) to compress the discovery-to-ship cycle and keep a one-person team moving fast.",
      ],
      es: [
        "Desarrollo de un MVP para el sector gastronómico de punta a punta: definición de producto, arquitectura de información, modelo de datos, UI y despliegue.",
        "Diseño del modelo de datos y control de acceso basado en roles para personal y gerentes de locales, implementando luego las pantallas y flujos operativos.",
        "Uso de desarrollo asistido por IA (OpenCode, GitHub Copilot) para comprimir el ciclo de descubrimiento a lanzamiento y mantener alta velocidad en un equipo unipersonal.",
      ],
    },
    current: true,
  },
  {
    id: "intive-banco-cordoba",
    company: "Intive",
    client: "Banco de Córdoba",
    domain: {
      en: "Regulated banking",
      es: "Banca regulada",
    },
    role: {
      en: "Mobile Engineer",
      es: "Ingeniero Mobile",
    },
    start: { year: 2025 },
    end: { year: 2026 },
    workMode: "remote",
    stack: ["React Native", "Node.js", "PostgreSQL"],
    highlights: {
      en: [
        "Extended Banco de Córdoba's business banking app in React Native, reusing the consumer app's navigation and design system to ship B2B flows faster.",
        "Connected React Native screens to Node.js and PostgreSQL services, handling authentication, session expiry and error states in a regulated banking context.",
        "Worked inside an external squad (Intive + bank stakeholders) through code review, QA cycles and staged releases.",
      ],
      es: [
        "Ampliación de la aplicación de banca empresas de Banco de Córdoba en React Native, reutilizando la navegación y el sistema de diseño de la app de individuos para acelerar entregas B2B.",
        "Integración de pantallas en React Native con servicios en Node.js y PostgreSQL, gestionando autenticación, expiración de sesión y estados de error en un entorno bancario regulado.",
        "Trabajo integrado en un squad externo (Intive + referentes del banco) mediante revisiones de código, ciclos de QA y despliegues escalonados.",
      ],
    },
  },
  {
    id: "globant-seven-parks",
    company: "Globant",
    client: "Seven Parks",
    domain: {
      en: "Theme parks · Real-time queues",
      es: "Parques temáticos · Filas en tiempo real",
    },
    role: {
      en: "Senior Frontend Developer",
      es: "Desarrollador Frontend Senior",
    },
    start: { year: 2024 },
    end: { year: 2025 },
    workMode: "remote",
    stack: ["React", "Zustand", "Tailwind CSS", "TypeScript"],
    highlights: {
      en: [
        "Shipped the launch of a theme-park companion app: virtual queues, live attraction information, waiting-time games and ticket purchase.",
        "Modelled real-time queue state with Zustand so multiple screens stayed in sync under concurrent updates.",
        "Built the Tailwind-based UI layer reused across attractions and park experiences.",
      ],
      es: [
        "Lanzamiento de una aplicación complementaria para parques temáticos: filas virtuales, información de atracciones en vivo, juegos de espera y compra de entradas.",
        "Modelado del estado de filas en tiempo real con Zustand para mantener múltiples pantallas sincronizadas ante actualizaciones concurrentes.",
        "Construcción de la capa de interfaz basada en Tailwind CSS reutilizada en diversas atracciones y experiencias del parque.",
      ],
    },
  },
  {
    id: "kani-health",
    company: "Kani Health",
    domain: {
      en: "Healthcare",
      es: "Salud",
    },
    role: {
      en: "Frontend Developer",
      es: "Desarrollador Frontend",
    },
    employmentType: {
      en: "Part-time contract",
      es: "Contrato part-time",
    },
    start: { year: 2022 },
    end: { year: 2025 },
    workMode: "remote",
    stack: ["React", "React Native", "Firebase", "Tailwind CSS"],
    highlights: {
      en: [
        "Shipped the product MVP in 2022 with React Native and Firebase (Realtime Database, social login, storage).",
        "Returned full-time in 2025 to lead front-end development and task-management features for patient- and doctor-facing workflows.",
        "Consolidated duplicated UI into reusable React + Tailwind components, speeding up delivery of new screens.",
      ],
      es: [
        "Lanzamiento del MVP del producto en 2022 con React Native y Firebase (Realtime Database, inicio de sesión social y almacenamiento).",
        "Regreso a tiempo completo en 2025 para liderar el desarrollo frontend y funcionalidades de gestión de tareas en flujos para pacientes y médicos.",
        "Consolidación de interfaces duplicadas en componentes reutilizables de React + Tailwind CSS, acelerando la entrega de nuevas pantallas.",
      ],
    },
  },
  {
    id: "telecom-personal-pay-flow",
    company: "Telecom Argentina",
    client: "Personal Pay / Flow",
    domain: {
      en: "Fintech · Streaming · Design system",
      es: "Fintech · Streaming · Sistema de diseño",
    },
    role: {
      en: "Frontend Developer",
      es: "Desarrollador Frontend",
    },
    start: { year: 2021 },
    end: { year: 2023 },
    workMode: "remote",
    stack: ["React Native", "React", "Redux Toolkit", "NativeBase"],
    highlights: {
      en: [
        "Built features for Personal Pay, a high-volume digital wallet, in React Native on top of a shared component library.",
        "Led creation of the app's new design system, standardising components across squads and removing divergent UI implementations.",
        "Maintained Flow, one of Argentina's largest streaming platforms, in React and Redux Toolkit.",
        "Mentored new engineers through Telecom's Teco XP hackathon, supporting hiring and onboarding.",
      ],
      es: [
        "Desarrollo de funcionalidades para Personal Pay, billetera digital de alto volumen, en React Native sobre una librería compartida de componentes.",
        "Liderazgo en la creación del nuevo sistema de diseño de la aplicación, estandarizando componentes entre squads y eliminando implementaciones divergentes.",
        "Mantenimiento y evolución de Flow, una de las plataformas de streaming más grandes de Argentina, utilizando React y Redux Toolkit.",
        "Mentoría de nuevos ingenieros a través del hackatón Teco XP de Telecom, apoyando procesos de selección e incorporación.",
      ],
    },
  },
  {
    id: "mitrol-crm-forms",
    company: "Mitrol",
    client: "CRM-Forms",
    domain: {
      en: "Contact-center CRM",
      es: "CRM para contact center",
    },
    role: {
      en: "Frontend Developer",
      es: "Desarrollador Frontend",
    },
    start: { year: 2020 },
    end: { year: 2021 },
    workMode: "remote",
    stack: ["React", "Redux", "Bootstrap"],
    highlights: {
      en: [
        "Supported CRM-Forms, a contact-centre agent system used for daily customer operations.",
        "Diagnosed and fixed production UI issues, keeping the tool stable for support teams.",
      ],
      es: [
        "Soporte y evolución de CRM-Forms, sistema para agentes de contact center utilizado en operaciones diarias de atención al cliente.",
        "Diagnóstico y resolución de incidencias de interfaz en producción, asegurando la estabilidad de la herramienta para los equipos de soporte.",
      ],
    },
  },
  {
    id: "black-mountain",
    company: "Black Mountain",
    client: "LemonBrew / Paymints",
    domain: {
      en: "Real-estate payments",
      es: "Pagos inmobiliarios",
    },
    role: {
      en: "Frontend Developer",
      es: "Desarrollador Frontend",
    },
    start: { year: 2020, month: 5 },
    end: { year: 2020, month: 10 },
    workMode: "remote",
    stack: ["React", "GraphQL", "Ant Design", "Auth0"],
    highlights: {
      en: [
        "Built the customer-facing web app for a US real-estate payments platform.",
        "Integrated GraphQL APIs and Auth0 authentication for secure financial transactions.",
      ],
      es: [
        "Desarrollo de la aplicación web orientada a clientes para una plataforma estadounidense de pagos inmobiliarios.",
        "Integración de APIs GraphQL y autenticación con Auth0 para transacciones financieras seguras.",
      ],
    },
  },
  {
    id: "globant-disney-openbank-rimac",
    company: "Globant",
    client: "Disney, Openbank, Rimac",
    domain: {
      en: "Banking · Media · Insurance",
      es: "Banca · Medios · Seguros",
    },
    role: {
      en: "Web UI Developer",
      es: "Desarrollador Web UI",
    },
    start: { year: 2018 },
    end: { year: 2020 },
    workMode: "remote",
    stack: ["React", "Redux", "React Native", "Expo", "TypeScript", "AEM"],
    highlights: {
      en: [
        "Delivered features for Openbank (Santander Group's fully digital bank), including accessible, regulated banking UI in React and Redux.",
        "Built insurance sales-commission tooling for Rimac and supported Disney brand sites (ABC, FX, National Geographic) on the Unison CMS.",
        "Worked across React Native/Expo mobile apps and AEM-based web platforms, adapting to each client's stack.",
      ],
      es: [
        "Entrega de funcionalidades para Openbank (banco 100 % digital del Grupo Santander), incluyendo interfaces bancarias reguladas y accesibles en React y Redux.",
        "Desarrollo de herramientas de comisiones de venta de seguros para Rimac y soporte a sitios de marcas de Disney (ABC, FX, National Geographic) sobre Unison CMS.",
        "Trabajo transversal en aplicaciones móviles con React Native/Expo y plataformas web basadas en AEM, adaptándome al stack tecnológico de cada cliente.",
      ],
    },
  },
  {
    id: "sovos-tce",
    company: "Sovos",
    client: "Tax Calculation Engine",
    domain: {
      en: "Tax software",
      es: "Software impositivo",
    },
    role: {
      en: "Software Engineer",
      es: "Ingeniero de Software",
    },
    start: { year: 2017 },
    end: { year: 2017 },
    workMode: "remote",
    stack: ["Java", "JavaScript", "HTML"],
    highlights: {
      en: [
        "Provided full-stack support for TCE, a tax calculation backend used by multiple company products.",
      ],
      es: [
        "Soporte full-stack para TCE, un backend de cálculo impositivo utilizado por múltiples productos de la compañía.",
      ],
    },
  },
  {
    id: "plato-del-dia",
    company: "Plato del Día",
    domain: {
      en: "Food delivery",
      es: "Delivery de comida",
    },
    role: {
      en: "Mobile Developer",
      es: "Desarrollador Mobile",
    },
    start: { year: 2016 },
    end: { year: 2017 },
    workMode: "remote",
    stack: ["React Native", "Firebase"],
    highlights: {
      en: [
        "Built a food-delivery startup app with React Native and Firebase Realtime Database.",
      ],
      es: [
        "Desarrollo de una aplicación móvil para una startup de delivery de comida con React Native y Firebase Realtime Database.",
      ],
    },
  },
  {
    id: "play-on",
    company: "Play On",
    domain: {
      en: "Fantasy gaming",
      es: "Juegos de fantasía",
    },
    role: {
      en: "Web Developer",
      es: "Desarrollador Web",
    },
    start: { year: 2016 },
    end: { year: 2016 },
    workMode: "remote",
    stack: ["Ruby on Rails", "Redis"],
    highlights: {
      en: [
        "Built a fantasy gaming platform with Ruby on Rails and Redis.",
      ],
      es: [
        "Construcción de una plataforma de juegos de fantasía utilizando Ruby on Rails y Redis.",
      ],
    },
  },
];
