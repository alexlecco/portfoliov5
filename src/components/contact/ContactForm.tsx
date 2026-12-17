"use client";

import { useState, type FormEvent } from "react";
import { CheckIcon } from "@/components/ui/icons";
import type { Dictionary } from "@/i18n";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm({
  formId,
  t,
}: {
  formId: string;
  t: Dictionary;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const copy = t.contact.form;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");

    data.set("_subject", `Portfolio contact from ${name}`);
    setStatus("sending");

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="border-t border-contact-line pt-6">
        <CheckIcon className="h-6 w-6 text-warm" />
        <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em]">
          {copy.successTitle}
        </h3>
        <p className="mt-2 leading-relaxed text-muted">{copy.successBody}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="button-secondary mt-6"
        >
          {copy.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-busy={status === "sending"}
      className="border-t border-contact-line pt-6"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold">
            {copy.name}
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="field mt-2"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold">
            {copy.email}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="field mt-2"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold"
        >
          {copy.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          aria-describedby="contact-message-hint"
          className="field mt-2 resize-y"
        />
        <p id="contact-message-hint" className="mt-2 text-xs text-muted">
          {copy.messageHint}
        </p>
      </div>

      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <button
        type="submit"
        disabled={status === "sending"}
        className="button-primary mt-6 w-full sm:w-auto"
      >
        {status === "sending" ? copy.sending : copy.submit}
      </button>

      {status === "error" ? (
        <p role="alert" className="mt-4 text-sm font-semibold text-warm">
          {copy.error}
        </p>
      ) : null}
    </form>
  );
}
