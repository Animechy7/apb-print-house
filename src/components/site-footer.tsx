import Link from "next/link";

import { business, navigation, whatsappLinks } from "@/data/site";

import { LogoMark } from "./logo-mark";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/80">
      <div className="mx-auto grid w-[min(1200px,calc(100%-1.25rem))] gap-10 py-14 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <LogoMark className="h-12 w-12" />
            <div>
              <p className="font-[family:var(--font-heading)] text-lg font-semibold uppercase tracking-[0.22em] text-slate-950">
                {business.name}
              </p>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                {business.fullName}
              </p>
            </div>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-600">{business.description}</p>
          <div className="space-y-2 text-sm text-slate-600">
            <p>{business.address}</p>
            <p>{business.phoneDisplay}</p>
            <p>{business.email}</p>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            Pages
          </h2>
          <div className="mt-4 flex flex-col gap-3">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-slate-700 transition hover:text-slate-950"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            Contact
          </h2>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-700">
            <a href={`tel:${business.phone}`} className="transition hover:text-slate-950">
              Call {business.phoneDisplay}
            </a>
            <a href={`mailto:${business.email}`} className="transition hover:text-slate-950">
              {business.email}
            </a>
            <a
              href={whatsappLinks.general}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-slate-950"
            >
              Chat on WhatsApp
            </a>
            <div className="space-y-1 pt-2 text-slate-600">
              {business.hours.map((slot) => (
                <p key={slot}>{slot}</p>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200/80">
        <div className="mx-auto flex w-[min(1200px,calc(100%-1.25rem))] flex-col gap-3 py-5 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>{new Date().getFullYear()} {business.fullName}. Printing and book shop services in Kailali.</p>
          <p>Built with Next.js and Tailwind CSS for a fast, deploy-ready experience.</p>
        </div>
      </div>
    </footer>
  );
}
