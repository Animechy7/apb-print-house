import { business, whatsappLinks } from "@/data/site";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLinks.general}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#22c55e] px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_35px_rgba(34,197,94,0.32)] transition hover:-translate-y-0.5 hover:bg-[#16a34a]"
      aria-label={`Chat with ${business.name} on WhatsApp`}
    >
      <span className="inline-flex h-2.5 w-2.5 rounded-full bg-white" />
      WhatsApp
    </a>
  );
}
