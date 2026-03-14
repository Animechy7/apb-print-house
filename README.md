# APB Website

A modern multi-page printing and book shop website built with Next.js 16, React 19 and Tailwind CSS 4.

## Included pages

- Home
- Services
- Pricing
- Portfolio
- About Us
- Contact

## Included features

- Responsive modern design
- WhatsApp floating action button
- Service-specific WhatsApp call-to-actions
- Contact form with email and WhatsApp actions
- Order request form with paper size, print mode, copies, finishing and file selection
- Google Maps embed section
- Portfolio gallery with lightweight custom SVG artwork
- SEO metadata, sitemap and robots.txt

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Notes about forms

The contact form and order request form are designed to work without a backend setup:

- Contact form can open a prepared email draft or WhatsApp message
- Order request form opens a structured WhatsApp order message and lets customers attach files manually in WhatsApp after the chat opens

If you want true server-side file storage or email delivery later, connect a form backend such as a custom API route plus email/storage provider.

## Deployment

### Vercel

1. Push this project to GitHub.
2. Import the repository into Vercel.
3. Vercel will detect Next.js automatically.
4. Deploy with the default settings.

### Netlify

1. Push this project to GitHub.
2. Import the repository into Netlify.
3. Netlify can detect Next.js automatically through its adapter.
4. Deploy with the default Next.js settings unless you have a custom workflow.

## Customization

Business details and reusable site content are centralized in:

- `src/data/site.ts`

Key branding, SEO and layout settings are in:

- `src/app/layout.tsx`
- `src/app/globals.css`

Interactive forms live in:

- `src/components/contact-form.tsx`
- `src/components/order-request-form.tsx`
