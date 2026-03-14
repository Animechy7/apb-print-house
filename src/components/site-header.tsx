"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import {
  business,
  navigation,
  primaryNavigation,
  secondaryNavigation,
  whatsappLinks,
} from "@/data/site";

import { LogoMark } from "./logo-mark";

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  const secondaryActive = secondaryNavigation.some((item) => isActivePath(pathname, item.href));

  return (
    <header className="sticky top-4 z-50 mx-auto w-[min(1200px,calc(100%-1.25rem))]">
      <div className="nav-shell">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3"
          aria-label={`${business.name} home`}
          onClick={() => setIsOpen(false)}
        >
          <LogoMark />
          <div className="min-w-0">
            <p className="font-[family:var(--font-heading)] text-lg font-semibold uppercase tracking-[0.22em] text-slate-950">
              {business.name}
            </p>
            <p className="hidden text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-slate-500 sm:block">
              {business.fullName}
            </p>
          </div>
        </Link>

        <nav aria-label="Primary" className="nav-ribbon hidden xl:flex">
          {primaryNavigation.map((item) => {
            const active = isActivePath(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${active ? "nav-link-active" : ""}`}
                onClick={() => setIsMoreOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="nav-dropdown-shell">
            <button
              type="button"
              className={`nav-link ${secondaryActive || isMoreOpen ? "nav-link-active" : ""}`}
              aria-expanded={isMoreOpen}
              aria-controls="desktop-more-menu"
              onClick={() => setIsMoreOpen((value) => !value)}
            >
              More
            </button>

            {isMoreOpen ? (
              <div id="desktop-more-menu" className="nav-dropdown">
                {secondaryNavigation.map((item) => {
                  const active = isActivePath(pathname, item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`nav-dropdown-link ${active ? "nav-dropdown-link-active" : ""}`}
                      onClick={() => setIsMoreOpen(false)}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={whatsappLinks.general}
            target="_blank"
            rel="noreferrer"
            className="button-primary"
          >
            WhatsApp Quote
          </a>
        </div>

        <button
          type="button"
          className="menu-button xl:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {isOpen ? (
        <div id="mobile-nav" className="mobile-sheet xl:hidden">
          <div className="grid gap-2">
            {navigation.map((item) => {
              const active = isActivePath(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link justify-between ${active ? "nav-link-active" : ""}`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-5 flex flex-col gap-3 border-t border-slate-200/80 pt-5">
            <a href={`tel:${business.phone}`} className="nav-ghost justify-center">
              Call {business.phoneDisplay}
            </a>
            <a
              href={whatsappLinks.general}
              target="_blank"
              rel="noreferrer"
              className="button-primary justify-center"
              onClick={() => setIsOpen(false)}
            >
              WhatsApp {business.name}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
