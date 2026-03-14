import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";

import { business, siteUrl } from "@/data/site";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";

import "./globals.css";

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${business.name} | Printing and Book Shop Services`,
    template: `%s | ${business.name}`,
  },
  description: business.description,
  applicationName: business.name,
  keywords: [
    "printing shop",
    "banner printing",
    "exam paper printing",
    "document typing",
    "wedding card printing",
    "photocopy and lamination",
    "book shop",
    "Kailali printing service",
  ],
  openGraph: {
    title: `${business.name} | Printing and Book Shop Services`,
    description: business.description,
    url: siteUrl,
    siteName: business.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/og-cover.svg",
        width: 1200,
        height: 630,
        alt: `${business.name} printing and book shop website preview`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${business.name} | Printing and Book Shop Services`,
    description: business.description,
    images: ["/images/og-cover.svg"],
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.variable} ${sora.variable} antialiased`}>
        <div className="page-shell">
          <div className="page-grid" aria-hidden="true" />
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <WhatsAppFloat />
        </div>
      </body>
    </html>
  );
}
