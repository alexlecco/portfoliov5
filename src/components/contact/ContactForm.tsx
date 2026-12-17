"use client";

import { useState, type FormEvent } from "react";
import { CheckIcon } from "@/components/ui/icons";
import type { Dictionary } from "@/i18n";

type Status = "idle" | "sending" | "success" | "error";
type FieldErrors = { name?: string; email?: string; message?: string };

export function ContactForm({
  formId,
  t,
  email,
}: {
  formId: string;
  t: Dictionary;
  email: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const copy = t.contact.form;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const emailValue = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const nextErrors: FieldErrors = {};
    if (!name) nextErrors.name = copy.fieldRequired;
    if (!emailValue) nextErrors.email = copy.fieldRequired;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      nextErrors.email = copy.emailInvalid;
    }
    if (!message) nextErrors.message = copy.fieldRequired;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = nextErrors.name
        ? "contact-name"
        : nextErrors.email
          ? "contact-email"
          : "contact-message";
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    data.set("name", name);
    data.set("email", emailValue);
    data.set("message", message);
    data.set("_subject", `Portfolio contact from ${name}`);
    setStatus("sending");

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timeoutId);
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
      noValidate
      aria-busy={status === "sending"}
      className="border-t border-contact-line pt-6"
    >
      <h3 className="font-display text-2xl font-bold tracking-[-0.02em]">
        {copy.title}
      </h3>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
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
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="field mt-2"
          />
          {errors.name ? (
            <p
              id="contact-name-error"
              className="mt-1.5 text-xs font-semibold text-warm"
            >
              {errors.name}
            </p>
          ) : null}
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
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className="field mt-2"
          />
          {errors.email ? (
            <p
              id="contact-email-error"
              className="mt-1.5 text-xs font-semibold text-warm"
            >
              {errors.email}
            </p>
          ) : null}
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
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={
            errors.message
              ? "contact-message-hint contact-message-error"
              : "contact-message-hint"
          }
          className="field mt-2 resize-y"
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            className="mt-1.5 text-xs font-semibold text-warm"
          >
            {errors.message}
          </p>
        ) : null}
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
          {copy.errorLead}{" "}
          <a href={`mailto:${email}`} className="link">
            {copy.errorLink}
          </a>
        </p>
      ) : null}
    </form>
  );
}
