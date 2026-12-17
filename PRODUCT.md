# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: engineering leads, CTOs and senior peers who open the site to judge technical depth and craft before deciding whether to talk to Alex. Secondary: technical recruiters screening for senior web/mobile roles.

They arrive from a CV, LinkedIn, GitHub or a referral, usually on a laptop during a hiring pass and often again on a phone before a call. They skim for evidence of production work, then look for the CV, email or a reason to start a conversation.

## Product Purpose

A one-page bilingual portfolio for Alex Villecco, senior software engineer (web & mobile). It exists so a visitor can verify eight years of hands-on production work in a couple of minutes and leave with a next step: download the CV, or reach out by email or the contact form to set up an interview or intro call.

Success means a downloaded CV or an inbound email about a role or conversation.

## Positioning

Production interfaces, not demos: Alex has shipped web and mobile products for fintech, banking, streaming and healthcare (Personal Pay, Flow, Openbank, Banco de Córdoba, Disney, Seven Parks), led a design system adopted across squads, and currently owns a SaaS product (Conto) end to end as founder. The portfolio competes on demonstrated shipping range and ownership, not on visual novelty.

## Operating Context

- Evaluated in a hiring or vetting context, in parallel with LinkedIn and GitHub, not browsed as entertainment.
- Used on both desktop and mobile, in English or Spanish; visitors may switch language or theme at any time.
- Contact happens through email, the Formspree-backed contact form with a mailto fallback, GitHub or LinkedIn.
- The site is a static export self-hosted behind Caddy.

## Capabilities and Constraints

- One page with four sections: profile, experience, projects, contact. No blog or separate case-study pages.
- Bilingual English (`/`) and Spanish (`/es/`); both locales are first-class and must stay in sync.
- No public phone number. Contact is email, GitHub, LinkedIn, contact form and CV PDFs.
- Static export, no server runtime required.
- Content lives in typed files under `src/content/`; UI copy lives in the i18n dictionary.
- Theme toggle with a circular reveal; reduced-motion preferences must be respected.
- Real facts only: no invented testimonials, metrics, employers or projects.
- "8 years" means full-time professional experience from 2018 onward; roles from 2016–2017 are presented as early career, not counted in that total.

## Brand Commitments

- Name and identity: Alex Villecco, with the existing AV monogram.
- Voice: first-person, plain, specific, no hype or inflated claims.
- Current look is an in-house "production interfaces" identity chosen by Alex; visual direction may evolve, product truth may not.

## Evidence on Hand

- CV PDFs: `public/cv/Alex-Villecco-CV-EN.pdf` and `public/cv/Alex-Villecco-CV-ES.pdf`.
- Typed content: `src/content/profile.ts`, `experience.ts`, `projects.ts` (Conto, in progress), `skills.ts`, `education.ts`.
- Real links: email `alexlecco24@gmail.com`, GitHub `alexlecco`, LinkedIn `alex-villecco`.
- No testimonials, press, published case studies or public performance metrics exist; do not fabricate them.

## Product Principles

- Proof over adjectives: show employers, products and scope rather than claiming seniority.
- Fast to verify: the visitor should reach the CV or contact path within a few seconds.
- Handmade, not templated: the page should feel authored by an engineer with a point of view.
- Equal in both languages and on both screen sizes.
- Restraint under motion: animation supports reading, never delays it.

## Accessibility & Inclusion

- Target WCAG 2.2 AA: keyboard-operable controls, visible focus, semantic landmarks and headings, sufficient contrast in both themes.
- Respect `prefers-reduced-motion` and `prefers-color-scheme`.
- Language switches must preserve the current section and update document language, metadata and structured data.
