"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/i18n";
import { cn } from "@/lib/cn";

const sections = ["profile", "experience", "projects", "contact"] as const;

type SectionId = (typeof sections)[number];

export function SectionNav({ t }: { t: Dictionary }) {
  const [active, setActive] = useState<SectionId>("profile");

  useEffect(() => {
    const update = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let current: SectionId = sections[0];

      for (const id of sections) {
        const element = document.getElementById(id);
        if (
          element &&
          element.getBoundingClientRect().top + window.scrollY <= marker
        ) {
          current = id;
        }
      }

      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("smooth-scroll");
    return () => root.classList.remove("smooth-scroll");
  }, []);

  const items = [
    { id: "profile" as const, label: t.nav.profile },
    { id: "experience" as const, label: t.nav.experience },
    { id: "projects" as const, label: t.nav.projects },
    { id: "contact" as const, label: t.nav.contact },
  ];

  return (
    <nav aria-label={t.nav.label} className="min-w-0">
      <ul className="no-scrollbar nav-fade flex items-center gap-0.5 overflow-x-auto pr-4 lg:gap-1 lg:overflow-visible lg:pr-0">
        {items.map((item) => (
          <li key={item.id} className="shrink-0">
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className={cn(
                "inline-flex h-10 items-center whitespace-nowrap rounded-full px-2.5 text-[13px] font-medium transition-colors min-[380px]:px-3 sm:text-sm lg:px-3.5",
                active === item.id
                  ? "bg-ink text-paper"
                  : "text-muted hover:bg-surface hover:text-ink",
              )}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
