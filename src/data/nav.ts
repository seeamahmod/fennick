export type NavLink = { label: string; to: string };

export const mainNav: NavLink[] = [
  { label: "Accounts", to: "/business-account" },
  { label: "Invoicing", to: "/invoicing" },
  { label: "Tax pot", to: "/tax-pot" },
  { label: "Pricing", to: "/pricing" },
  { label: "Guides", to: "/guides" },
];

/** Extra links for the full-screen menu on small screens. */
export const menuExtras: NavLink[] = [
  { label: "Expenses", to: "/expenses" },
  { label: "Tax calculator", to: "/tax-calculator" },
  { label: "Freelancer stories", to: "/stories" },
  { label: "Help centre", to: "/help" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Business account", to: "/business-account" },
      { label: "Invoicing", to: "/invoicing" },
      { label: "Tax pot", to: "/tax-pot" },
      { label: "Expenses", to: "/expenses" },
      { label: "Pricing", to: "/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Fennick", to: "/about" },
      { label: "Careers", to: "/careers" },
      { label: "Press", to: "/press" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Freelance guides", to: "/guides" },
      { label: "Help centre", to: "/help" },
      { label: "Security", to: "/security" },
      { label: "Service status", to: "/status" },
      { label: "Complaints", to: "/complaints" },
    ],
  },
];

export const legalNav: NavLink[] = [
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
  { label: "Cookies", to: "/cookies" },
  { label: "Accessibility", to: "/accessibility" },
];

/** Shown in the footer of every page. */
export const conceptLine =
  "Fennick is a concept website, not a real bank. It is not authorised or regulated by the FCA, holds no money and offers no accounts. Designed and developed by Seeam Ahmod.";
