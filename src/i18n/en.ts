export const en = {
  meta: {
    title: "Alex Villecco, Senior Software Engineer, Web & Mobile",
    description:
      "Senior software engineer with 8 years building web and mobile products for fintech, banking, streaming and healthcare. React, React Native, TypeScript and Next.js.",
  },
  nav: {
    label: "Sections",
    profile: "Profile",
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
  },
  actions: {
    viewExperience: "View experience",
    downloadCv: "Download CV",
    getInTouch: "Get in touch",
    sendMessage: "Send message",
    sending: "Sending...",
    copyEmail: "Copy email",
    copied: "Copied",
    backToTop: "Back to top",
    sendEmail: "Send email",
    seeProject: "See project",
    sendAnother: "Send another message",
  },
  theme: {
    light: "Light",
    dark: "Dark",
    switchToLight: "Switch to light theme",
    switchToDark: "Switch to dark theme",
  },
  locale: {
    label: "Language",
    en: "English",
    es: "Spanish",
    switchToEnglish: "Switch to English",
    switchToSpanish: "Switch to Spanish",
  },
  hero: {
    facts: {
      basedIn: "Based in",
      timezone: "Timezone",
      experience: "Experience",
      years: "years",
      remote: "Remote",
    },
  },
  experience: {
    title: "Experience",
    present: "Present",
    remote: "Remote",
    hybrid: "Hybrid",
    onsite: "On-site",
    client: "Client",
    skills: "Skills",
    education: "Education",
    languages: "Languages",
    downloadCv: "Download CV",
  },
  projects: {
    title: "Projects",
    intro: "A few things I'm building, starting with Conto.",
    status: {
      live: "Live",
      "in-progress": "In progress",
      archived: "Archived",
    },
    emptyTitle: "More projects are in the works.",
    emptyBody:
      "If you're building something in fintech, health or hospitality, I'd like to hear about it.",
    emptyCta: "Tell me about it",
  },
  contact: {
    title: "Contact",
    intro: "Have a role, a product or an idea? Send me a note.",
    emailLabel: "Email",
    locationLabel: "Location",
    timezoneLabel: "Timezone",
    socialsLabel: "Elsewhere",
    form: {
      name: "Name",
      email: "Email",
      message: "Message",
      messageHint: "A few lines about the role, product or idea.",
      submit: "Send message",
      sending: "Sending...",
      successTitle: "Message sent.",
      successBody: "Thanks for reaching out. I'll get back to you soon.",
      sendAnother: "Send another message",
      error: "Something went wrong. Try again or email me directly.",
      fallbackTitle: "Prefer email?",
      fallbackBody: "Write to me directly and I'll get back to you.",
      fallbackCta: "Send email",
    },
  },
  footer: {
    rights: "All rights reserved.",
    builtWith: "Built with Next.js.",
  },
  a11y: {
    skipToContent: "Skip to content",
    opensInNewTab: "opens in a new tab",
    externalLink: "External link",
  },
} as const;

type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof en>;
