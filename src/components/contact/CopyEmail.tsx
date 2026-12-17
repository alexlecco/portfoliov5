"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/ui/icons";

type CopyState = "idle" | "copied" | "failed";

export function CopyEmail({
  email,
  copyLabel,
  copiedLabel,
  failedLabel,
}: {
  email: string;
  copyLabel: string;
  copiedLabel: string;
  failedLabel: string;
}) {
  const [state, setState] = useState<CopyState>("idle");
  const timeout = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeout.current) window.clearTimeout(timeout.current);
    };
  }, []);

  function resetAfter(delay: number) {
    if (timeout.current) window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => setState("idle"), delay);
  }

  async function copy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const area = document.createElement("textarea");
        area.value = email;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        const succeeded = document.execCommand("copy");
        document.body.removeChild(area);
        if (!succeeded) throw new Error("Copy command failed");
      }

      setState("copied");
      resetAfter(2000);
    } catch {
      setState("failed");
      resetAfter(4000);
    }
  }

  const label =
    state === "copied"
      ? copiedLabel
      : state === "failed"
        ? failedLabel
        : copyLabel;

  return (
    <button
      type="button"
      onClick={copy}
      className="contact-copy mt-4 inline-flex min-h-10 items-center gap-2 text-left text-sm font-medium transition-colors"
    >
      {state === "copied" ? (
        <CheckIcon className="h-4 w-4 shrink-0" />
      ) : (
        <CopyIcon className="h-4 w-4 shrink-0" />
      )}
      <span aria-hidden="true">{label}</span>
      <span aria-live="polite" className="sr-only">
        {state === "idle" ? "" : label}
      </span>
    </button>
  );
}
