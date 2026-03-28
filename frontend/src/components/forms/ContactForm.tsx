"use client";

import { FormEvent, useState } from "react";
import { contactFormLabels } from "@/content/contact";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const labelClass = "block text-sm font-medium text-slate-800";
  const fieldClass =
    "mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500";

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <label htmlFor="contact-name" className={labelClass}>
          {contactFormLabels.name}
        </label>
        <input
          id="contact-name"
          required
          name="name"
          autoComplete="name"
          placeholder={contactFormLabels.namePlaceholder}
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="contact-email" className={labelClass}>
          {contactFormLabels.email}
        </label>
        <input
          id="contact-email"
          required
          name="email"
          type="email"
          autoComplete="email"
          placeholder={contactFormLabels.emailPlaceholder}
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="contact-company" className={labelClass}>
          {contactFormLabels.company}
        </label>
        <input
          id="contact-company"
          name="company"
          autoComplete="organization"
          placeholder={contactFormLabels.companyPlaceholder}
          className={fieldClass}
        />
      </div>
      <div>
        <label htmlFor="contact-message" className={labelClass}>
          {contactFormLabels.message}
        </label>
        <textarea
          id="contact-message"
          required
          name="message"
          placeholder={contactFormLabels.messagePlaceholder}
          className={`${fieldClass} min-h-36`}
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-md bg-brand-600 px-4 py-3 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-70"
      >
        {status === "loading" ? contactFormLabels.submitting : contactFormLabels.submit}
      </button>
      {status === "success" && <p className="text-sm text-emerald-800">{contactFormLabels.success}</p>}
      {status === "error" && <p className="text-sm text-red-700">{contactFormLabels.error}</p>}
    </form>
  );
}
