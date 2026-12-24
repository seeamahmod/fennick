import { guides } from "./guides";
import { helpItems } from "./help";
import { stories } from "./stories";

export const site = {
  name: "Fennick",
  lang: "en-GB",
  dir: "ltr" as "ltr" | "rtl",
  locale: "en_GB",
  /** 1200x630 share image in /public */
  image: "/og.jpg",
};

export type PageMeta = {
  path: string;
  /** Unique, 30 to 60 characters, main keyword first */
  title: string;
  /** Unique, 110 to 160 characters */
  description: string;
  noindex?: boolean;
  /** Extra JSON-LD objects (FAQPage, Article, Service). Breadcrumbs are added automatically. */
  jsonLd?: object[];
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: helpItems.map((h) => ({ "@type": "Question", name: h.q, acceptedAnswer: { "@type": "Answer", text: h.a } })),
};

/** One entry per real URL, detail pages included. The build pre-renders each one and lists it in the sitemap. */
export const pages: PageMeta[] = [
  { path: "/", title: "Business banking for UK freelancers | Fennick", description: "Invoicing, a tax pot that fills itself and expenses sorted from a photo: a concept business account for UK freelancers and sole traders." },
  { path: "/business-account", title: "Business account for sole traders | Fennick", description: "See your real safe-to-spend balance. A concept business account for UK sole traders that keeps tax and bills to one side, with every fee listed." },
  { path: "/invoicing", title: "Invoicing for UK freelancers | Fennick", description: "Write an invoice in under a minute, send it as a link and let polite reminders chase it. Try the free invoice builder for UK freelancers." },
  { path: "/tax-pot", title: "Tax pot for the self-employed | Fennick", description: "Move a share of every payment aside for Self Assessment, automatically. Split a sample payment and see what sole traders owe at each profit level." },
  { path: "/expenses", title: "Expenses app for sole traders | Fennick", description: "Match receipts from a photo and work out your 2026/27 mileage and working from home claims with a free calculator based on HMRC flat rates." },
  { path: "/pricing", title: "Pricing for sole trader accounts | Fennick", description: "Compare the Free, Pro and Studio plans line by line, switch between monthly and yearly prices, and find the cheapest plan for your month." },
  { path: "/tax-calculator", title: "Sole trader tax calculator 2026/27 | Fennick", description: "Work out Income Tax and Class 4 National Insurance on your self-employed profit for 2026/27, including Scotland, with every band shown." },
  { path: "/stories", title: "Freelancer stories from across the UK | Fennick", description: "How a photographer, an illustrator, a furniture maker and a ceramicist handle invoices, tax and receipts. Fictional stories, familiar problems." },
  ...stories.map((s) => ({
    path: `/stories/${s.slug}`,
    title: `${s.name}, ${s.trade.toLowerCase()} | Fennick`,
    description: `${s.title}. ${s.trade} ${s.name} from ${s.city} shares a working week, a tax pot rate and advice for others in the trade.`,
  })),
  { path: "/guides", title: "Tax and money guides for sole traders | Fennick", description: "Plain English guides to Self Assessment, VAT, expenses, invoices and paying yourself, with figures checked against GOV.UK in December 2026." },
  ...guides.map((g) => ({
    path: `/guides/${g.slug}`,
    title: g.seoTitle,
    description: g.seoDescription,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: g.title,
        description: g.seoDescription,
        inLanguage: "en-GB",
        articleSection: g.category,
        datePublished: "2026-12-24",
        author: { "@type": "Person", name: "Seeam Ahmod" },
      },
    ],
  })),
  { path: "/security", title: "Account security and scam checks | Fennick", description: "Try freezing a card, see which moments get a second check, learn the signs of a scam and read how UK deposit protection really works." },
  { path: "/help", title: "Help centre: questions and answers | Fennick", description: "Search answers about invoices, reminders, the tax pot, receipts, cards and plans, or browse by topic. Clear answers for UK sole traders.", jsonLd: [faqLd] },
  { path: "/about", title: "About Fennick, banking for one | Fennick", description: "Why Fennick is shaped around freelance life and Sunday-evening paperwork, what it stands for, and which parts of this concept site are real." },
  { path: "/careers", title: "Careers and sample roles | Fennick", description: "Sample roles in product, engineering and support, with first three months and a four-step hiring process. A concept page: we are not hiring." },
  { path: "/press", title: "Press facts and brand colours | Fennick", description: "What Fennick is, who designed and developed it, which facts are real, and how the logo and brand colours look. For anyone writing about it." },
  { path: "/contact", title: "Contact us and find answers | Fennick", description: "Choose a topic to get to the quickest answer about the app, tax and VAT, complaints or this website, or try the demo contact form." },
  { path: "/status", title: "Service status, sample page | Fennick", description: "A sample status page showing how Fennick would report on card payments, transfers, invoicing and the app, and what each status word means." },
  { path: "/complaints", title: "How to complain about a UK bank | Fennick", description: "The steps and time limits for complaining to a UK financial firm: 15 days, 8 weeks, and when to go to the Financial Ombudsman Service." },
  { path: "/download", title: "The Fennick app: a design preview | Fennick", description: "See the design of the Fennick app for freelancers and the four ideas behind its screens. This is a concept, so there is no app to download." },
  { path: "/open-account", title: "Open a sole trader account: the steps | Fennick", description: "The five steps to opening a sole trader business account in about 8 minutes, and what you would need. A concept demo with no real account." },
  { path: "/log-in", title: "Log in happens in the app | Fennick", description: "Fennick is designed with no website log in: your face or fingerprint opens the app. What to do with a new phone or a forgotten passcode." },
  { path: "/privacy", title: "Privacy: what this site collects | Fennick", description: "This concept website has no analytics, and its forms do not send or store what you type. Read what stays on your device and how to clear it." },
  { path: "/terms", title: "Terms of use for this website | Fennick", description: "Fennick is a concept website and not a bank. Read what that means for the tax figures, the guides, the source code and how you use the site." },
  { path: "/cookies", title: "Cookies: this website sets none | Fennick", description: "No cookies, no banner. The one thing this website can keep in your browser is a guide checklist, and here is how to remove it if you want to." },
  { path: "/accessibility", title: "Accessibility statement | Fennick", description: "How this website supports keyboards, screen readers, large text and reduced motion, the limits we know about, and settings that can help you." },
];

export const notFound: PageMeta = {
  path: "/404",
  title: "Page not found | Fennick",
  description: "This page does not exist or has moved.",
  noindex: true,
};

export const metaFor = (pathname: string) => pages.find((p) => p.path === (pathname.replace(/\/+$/, "") || "/")) ?? notFound;
