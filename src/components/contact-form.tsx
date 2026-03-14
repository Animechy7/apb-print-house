"use client";

import { FormEvent } from "react";

import { business } from "@/data/site";
import { buildMailtoLink, buildWhatsAppLink } from "@/lib/utils";

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) {
      return;
    }

    const formData = new FormData(form);
    const submitEvent = event.nativeEvent as SubmitEvent;
    const submitter = submitEvent.submitter as HTMLButtonElement | null;
    const channel = submitter?.dataset.channel ?? "email";

    const name = String(formData.get("name") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const email = String(formData.get("email") ?? "");
    const topic = String(formData.get("topic") ?? "");
    const message = String(formData.get("message") ?? "");

    const subject = `New inquiry for ${topic || `${business.name} services`}`;
    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Topic: ${topic}`,
      "",
      "Message:",
      message,
    ].join("\n");

    if (channel === "whatsapp") {
      window.open(
        buildWhatsAppLink(
          business.whatsappPhone,
          `Hello ${business.name},\n\n${body}\n\nPlease share pricing and next steps.`,
        ),
        "_blank",
        "noopener,noreferrer",
      );
      return;
    }

    window.location.href = buildMailtoLink(business.email, subject, body);
  }

  return (
    <form onSubmit={handleSubmit} className="surface-panel space-y-5 p-6">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Full name</span>
          <input
            name="name"
            type="text"
            required
            className="field-input"
            placeholder="Your name"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Phone number</span>
          <input
            name="phone"
            type="tel"
            required
            className="field-input"
            placeholder="98XXXXXXXX"
          />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Email address</span>
          <input
            name="email"
            type="email"
            required
            className="field-input"
            placeholder="you@example.com"
          />
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Topic</span>
          <input
            name="topic"
            type="text"
            required
            className="field-input"
            placeholder="Banner printing, exam papers, wedding cards..."
          />
        </label>
      </div>

      <label className="block space-y-2 text-sm font-medium text-slate-700">
        <span>Message</span>
        <textarea
          name="message"
          required
          rows={5}
          className="field-input min-h-32 resize-y"
          placeholder="Tell us what you need, your deadline and any print details."
        />
      </label>

      <div className="flex flex-wrap gap-3">
        <button type="submit" data-channel="email" className="button-primary">
          Send via Email
        </button>
        <button type="submit" data-channel="whatsapp" className="button-secondary">
          Send via WhatsApp
        </button>
      </div>
    </form>
  );
}
