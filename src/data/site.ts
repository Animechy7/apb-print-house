import { buildWhatsAppLink } from "@/lib/utils";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://apb-print-house.vercel.app";

export const business = {
  name: "APB",
  shortName: "APB",
  fullName: "ANUP PUSTAK BHANDAR",
  tagline: "Premium printing, stationery and book shop services with a polished finish",
  description:
    "APB, short for ANUP PUSTAK BHANDAR, is a modern printing and book shop in Gauriganga-9, Masuriya, Kailali offering banner printing, exam paper printing, document typing, wedding card printing, photocopy, lamination and everyday book shop services.",
  phone: "+9779848675229",
  phoneDisplay: "+977 9848675229",
  whatsappPhone: "9779848675229",
  whatsappDefaultMessage:
    "Hello APB, I would like to get a quote for your printing services.",
  email: "animechy7@gmail.com",
  address: "Gauriganga-9, Masuriya, Kailali",
  hours: [
    "Sunday to Friday: 7:00 AM - 8:00 PM",
    "Saturday: 8:00 AM - 5:00 PM",
  ],
  mapQuery: "Gauriganga-9, Masuriya, Kailali",
};

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export const primaryNavigation = [
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export const secondaryNavigation = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About Us" },
];

export const stats = [
  {
    value: "Same Day",
    label: "Fast support for urgent print, copy and typing jobs.",
  },
  {
    value: "6 Core Services",
    label: "A complete neighborhood solution for print and book shop needs.",
  },
  {
    value: "School & Event Ready",
    label: "Trusted for exam papers, wedding cards and local business print work.",
  },
];

export const services = [
  {
    slug: "banner-printing",
    title: "Banner Printing",
    summary:
      "Premium flex banners, indoor displays and promotional signage for shops, schools and events.",
    description:
      "High-visibility banners with durable materials, balanced color output and layout support for local campaigns and launch events.",
    features: [
      "Indoor and outdoor banner sizes",
      "Shop promotions and event backdrops",
      "Design cleanup before print",
    ],
    ctaLabel: "Get Banner Quote",
    image: "/images/portfolio/banner-display.svg",
    message:
      "Hello APB, I need Banner Printing. Please share sizes, material options, price and delivery time.",
  },
  {
    slug: "exam-paper-printing",
    title: "Exam Paper Printing",
    summary:
      "Cleanly formatted question papers, notices and result sheets for schools, colleges and training centers.",
    description:
      "Structured document output with readable layouts, reliable batching and finishing options for academic institutions.",
    features: [
      "Question papers and answer sheets",
      "Result sheets and notices",
      "Bulk-ready sorted print sets",
    ],
    ctaLabel: "Ask About Exam Printing",
    image: "/images/portfolio/exam-pack.svg",
    message:
      "Hello APB, I need Exam Paper Printing. Please tell me about paper options, quantity pricing and turnaround time.",
  },
  {
    slug: "typing-and-formatting",
    title: "Document Typing & Formatting",
    summary:
      "Typing from handwritten notes plus layout, formatting and print-ready document preparation.",
    description:
      "Ideal for letters, reports, CVs, school material and office documents that need cleaner structure and presentation.",
    features: [
      "Typing from handwritten notes",
      "CVs, reports and certificates",
      "English and Nepali document support",
    ],
    ctaLabel: "Start Typing Request",
    image: "/images/portfolio/document-prep.svg",
    message:
      "Hello APB, I need document typing and formatting. Please tell me how I can send my file or handwritten notes.",
  },
  {
    slug: "wedding-card-printing",
    title: "Wedding Card Printing",
    summary:
      "Elegant invitation suites, inserts and custom celebration stationery for memorable events.",
    description:
      "Refined layout options, quality paper choices and polished finishing for wedding cards and family invitations.",
    features: [
      "Classic and modern invitation styles",
      "Custom inserts and envelopes",
      "Paper and finishing guidance",
    ],
    ctaLabel: "Plan Wedding Cards",
    image: "/images/portfolio/wedding-suite.svg",
    message:
      "Hello APB, I want Wedding Card printing. Please share available styles, paper choices and pricing.",
  },
  {
    slug: "photocopy-lamination",
    title: "Photocopy & Lamination",
    summary:
      "Everyday copy, scan, lamination and finishing work for students, offices and families.",
    description:
      "Reliable black-and-white and color output with neat lamination, spiral binding and presentation finishing.",
    features: [
      "Black and white or color copies",
      "Lamination and spiral binding",
      "Short-run and daily service support",
    ],
    ctaLabel: "Ask for Copy Service",
    image: "/images/portfolio/lamination-desk.svg",
    message:
      "Hello APB, I need photocopy or lamination services. Please share pricing and available finishing options.",
  },
  {
    slug: "book-shop-services",
    title: "Book Shop Services",
    summary:
      "Books, notebooks, stationery, exam supplies and daily essentials in one convenient location.",
    description:
      "A practical book and stationery section that supports students, parents, teachers and office teams.",
    features: [
      "Books, notebooks and exam copies",
      "School and office stationery",
      "One-stop local convenience",
    ],
    ctaLabel: "Ask About Books",
    image: "/images/portfolio/book-shop.svg",
    message:
      "Hello APB, I want to ask about books and stationery available in your shop.",
  },
] as const;

export const processSteps = [
  {
    title: "Share your requirement",
    text: "Send your text, sample, dimensions or draft by visit, phone, email or WhatsApp.",
  },
  {
    title: "We prepare the layout",
    text: "We organize the format, paper setup, print method and finishing details before production.",
  },
  {
    title: "Approve the direction",
    text: "For custom work like banners and wedding cards, we align the look before final printing.",
  },
  {
    title: "Print, finish and deliver",
    text: "Your order is printed neatly, finished properly and kept ready for pickup or local delivery.",
  },
];

export const pricingHighlights = [
  {
    name: "Quick Copy",
    price: "From Rs. 3 / page",
    description: "Black-and-white photocopy and short-run document printing.",
    features: ["Fast walk-in service", "Good for notes and forms", "Single-page to bulk quantity"],
  },
  {
    name: "Document Pro",
    price: "From Rs. 25 / page",
    description: "Color document printing, formatting support and office-ready output.",
    features: ["Color print setup", "Neat formatting", "Binding available"],
  },
  {
    name: "Event Print",
    price: "Custom Quote",
    description: "Wedding cards, banners and premium print jobs tailored to size and finish.",
    features: ["Design consultation", "Material options", "Event-ready finishing"],
  },
];

export const pricingNotes = [
  "Prices shown are starting estimates and may change based on size, paper, color coverage and finishing.",
  "Bulk orders for schools, offices and events are quoted separately for the best rate.",
  "Custom design work and urgent same-day jobs may include an additional service charge.",
];

export const portfolioItems = [
  {
    title: "Grand Opening Banner Set",
    category: "Banner Printing",
    description: "A bold storefront banner package designed for visibility and weather-ready display.",
    image: "/images/portfolio/banner-display.svg",
  },
  {
    title: "School Exam Print Batch",
    category: "Exam Paper Printing",
    description: "Organized question paper packs with numbering, sorting and clean academic formatting.",
    image: "/images/portfolio/exam-pack.svg",
  },
  {
    title: "Business Proposal Pack",
    category: "Typing & Formatting",
    description: "Typed, formatted and bound reports prepared for office presentation and submission.",
    image: "/images/portfolio/document-prep.svg",
  },
  {
    title: "Wedding Invitation Suite",
    category: "Wedding Cards",
    description: "Premium invitation cards with matching inserts, envelope styling and festive finishing.",
    image: "/images/portfolio/wedding-suite.svg",
  },
  {
    title: "Lamination & Finishing Desk",
    category: "Photocopy & Lamination",
    description: "Daily service work covering laminated certificates, copies and bound school projects.",
    image: "/images/portfolio/lamination-desk.svg",
  },
  {
    title: "Stationery & Book Counter",
    category: "Book Shop",
    description: "A well-organized front counter with notebooks, books and daily study essentials.",
    image: "/images/portfolio/book-shop.svg",
  },
];

export const testimonials = [
  {
    name: "Local School Coordinator",
    quote:
      "APB handled our exam paper set quickly and the formatting stayed clean from the first page to the last.",
  },
  {
    name: "Retail Business Owner",
    quote:
      "Their banner work looked polished, and they improved the layout before printing so it felt more professional.",
  },
  {
    name: "Wedding Family Client",
    quote:
      "Our invitation cards felt premium and arrived on time. The design guidance made the whole process easier.",
  },
];

export const values = [
  {
    title: "Presentation matters",
    text: "We focus on clean formatting, balanced color and neat finishing so every order feels reliable and polished.",
  },
  {
    title: "Built for everyday convenience",
    text: "From a single photocopy to a full event order, customers can get everything from one approachable local shop.",
  },
  {
    title: "Fast without feeling rushed",
    text: "Urgent jobs are handled with care so quick delivery never comes at the cost of readability or finish.",
  },
];

export const faqs = [
  {
    question: "Can customers send files before visiting?",
    answer:
      "Yes. Customers can contact APB by WhatsApp or email first, then send files, notes or print instructions before pickup.",
  },
  {
    question: "Do you handle bulk school and office orders?",
    answer:
      "Yes. Exam paper sets, notices, certificates, reports and business print bundles can all be quoted and prepared in bulk.",
  },
  {
    question: "How do wedding card orders usually work?",
    answer:
      "Customers share the wording, preferred style, quantity and paper feel. APB then prepares a design direction before final printing.",
  },
];

export const orderFormOptions = {
  paperSizes: ["A5", "A4", "A3", "Legal", "Custom Size"],
  printModes: ["Color", "Black & White"],
  finishing: ["None", "Binding", "Lamination", "Binding + Lamination"],
  services: services.map((service) => service.title),
};

export const whatsappLinks = {
  general: buildWhatsAppLink(
    business.whatsappPhone,
    business.whatsappDefaultMessage,
  ),
  services: Object.fromEntries(
    services.map((service) => [
      service.slug,
      buildWhatsAppLink(business.whatsappPhone, service.message),
    ]),
  ) as Record<string, string>,
};
