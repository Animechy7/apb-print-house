"use client";

import { ChangeEvent, FormEvent, useState } from "react";

import { business, orderFormOptions } from "@/data/site";
import { buildWhatsAppLink } from "@/lib/utils";

export function OrderRequestForm() {
  const [fileNames, setFileNames] = useState<string[]>([]);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    setFileNames(files.map((file) => file.name));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) {
      return;
    }

    const formData = new FormData(form);
    const body = [
      `Hello ${business.name}, I would like to request a print order.`,
      "",
      `Name: ${String(formData.get("name") ?? "")}`,
      `Phone: ${String(formData.get("phone") ?? "")}`,
      `Service: ${String(formData.get("service") ?? "")}`,
      `Paper size: ${String(formData.get("paperSize") ?? "")}`,
      `Print mode: ${String(formData.get("printMode") ?? "")}`,
      `Copies: ${String(formData.get("copies") ?? "")}`,
      `Finishing: ${String(formData.get("finishing") ?? "")}`,
      `Deadline: ${String(formData.get("deadline") ?? "")}`,
      `Files selected: ${fileNames.length > 0 ? fileNames.join(", ") : "No file listed"}`,
      "",
      "Notes:",
      String(formData.get("notes") ?? ""),
      "",
      "Please share pricing and confirm the next step. I will attach files in WhatsApp after the chat opens.",
    ].join("\n");

    window.open(
      buildWhatsAppLink(business.whatsappPhone, body),
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form onSubmit={handleSubmit} className="surface-panel space-y-5 p-6">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Customer name</span>
          <input name="name" type="text" required className="field-input" placeholder="Your full name" />
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Phone number</span>
          <input name="phone" type="tel" required className="field-input" placeholder="98XXXXXXXX" />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Service</span>
          <select name="service" required className="field-input">
            {orderFormOptions.services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Paper size</span>
          <select name="paperSize" required className="field-input">
            {orderFormOptions.paperSizes.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Color mode</span>
          <select name="printMode" required className="field-input">
            {orderFormOptions.printModes.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Number of copies</span>
          <input name="copies" type="number" min="1" required className="field-input" placeholder="100" />
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Binding / Lamination</span>
          <select name="finishing" required className="field-input">
            {orderFormOptions.finishing.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Preferred deadline</span>
          <input name="deadline" type="date" className="field-input" />
        </label>
        <label className="space-y-2 text-sm font-medium text-slate-700">
          <span>Upload files</span>
          <input
            name="files"
            type="file"
            multiple
            className="field-input file:mr-3 file:rounded-full file:border-0 file:bg-slate-950 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
            onChange={handleFileChange}
          />
          <span className="block text-xs leading-6 text-slate-500">
            Selected files: {fileNames.length > 0 ? fileNames.join(", ") : "No files selected yet"}
          </span>
        </label>
      </div>

      <label className="block space-y-2 text-sm font-medium text-slate-700">
        <span>Notes</span>
        <textarea
          name="notes"
          rows={5}
          className="field-input min-h-32 resize-y"
          placeholder="Mention size, quantity, design preference, pickup time or any special instructions."
        />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="button-primary">
          Send Order on WhatsApp
        </button>
        <p className="max-w-xl text-sm leading-7 text-slate-500">
          The form will prepare a WhatsApp order message with your print settings. After the chat
          opens, attach your file directly in WhatsApp.
        </p>
      </div>
    </form>
  );
}
