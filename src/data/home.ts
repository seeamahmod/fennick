import type { ComponentType } from "react";
import {
  BellIcon,
  FaceIdIcon,
  FileContentIcon,
  InstitutionIcon,
  LockIcon,
  PercentageIcon,
  ReceiptIcon,
  ShieldCheckIcon,
  StarIcon,
  UsersIcon,
  type IconProps,
} from "../components/icons";
import type { PhotoName } from "./photos";

type IconType = ComponentType<IconProps>;

export const heroPanels: { photo: PhotoName; label: string; alt: string; note: { title: string; when: string; body: string } }[] = [
  {
    photo: "isla",
    label: "Isla · Ceramicist, Bristol",
    alt: "Isla, a ceramicist, checking her phone in her pottery studio in Bristol",
    note: { title: "Invoice paid", when: "Just now", body: "£1,240.00 from Kiln & Co" },
  },
  {
    photo: "theo",
    label: "Theo · Photographer, London",
    alt: "Theo, a wedding photographer, on a London street with a camera round his neck",
    note: { title: "Reminder sent", when: "9:00", body: "£850.00 due from Hart & Vale" },
  },
  {
    photo: "priya",
    label: "Priya · Illustrator, Manchester",
    alt: "Priya, an illustrator, at her desk by a window over Manchester",
    note: { title: "Into your tax pot", when: "Today", body: "£264.00 set aside" },
  },
  {
    photo: "callum",
    label: "Callum · Furniture maker, Leeds",
    alt: "Callum, a furniture maker, planing timber in his Leeds workshop",
    note: { title: "Receipt matched", when: "Just now", body: "£64.80 at the timber yard" },
  },
];

export const trustFacts: { Icon: IconType; title: string; body: string }[] = [
  { Icon: ShieldCheckIcon, title: "FSCS protected", body: "Up to £85,000 with our partner bank" },
  { Icon: InstitutionIcon, title: "Regulated by the FCA", body: "Authorised e-money institution" },
  { Icon: StarIcon, title: "4.8 App Store rating", body: "From 38,000 freelancer reviews" },
  { Icon: UsersIcon, title: "120,000+ freelancers", body: "Across England, Scotland & Wales" },
];

export type FeatureTone = "white" | "ink" | "peach";

export const features: {
  id: "invoicing" | "tax-pot" | "expenses";
  Icon: IconType;
  tag: string;
  title: string;
  body: string;
  bullets: string[];
  link: { label: string; to: string };
  photo: PhotoName;
  alt: string;
  tone: FeatureTone;
}[] = [
  {
    id: "invoicing",
    Icon: FileContentIcon,
    tag: "Invoicing",
    title: "Send invoices that chase themselves",
    body: "Create a branded invoice in under a minute. Fennick tracks it, sends polite reminders and matches the payment the moment it lands.",
    bullets: ["Pay-by-link and bank transfer on every invoice", "Automatic reminders at 3, 7 and 14 days", "Late payment fees added for you, if you want"],
    link: { label: "How invoicing works", to: "/invoicing" },
    photo: "mairi",
    alt: "Mairi, a copywriter, working on a laptop in an Edinburgh cafe with the castle behind her",
    tone: "white",
  },
  {
    id: "tax-pot",
    Icon: PercentageIcon,
    tag: "Tax pot",
    title: "Tax set aside before you can spend it",
    body: "Pick a percentage and every payment in is split automatically. Your Self Assessment bill is waiting in its own pot by January.",
    bullets: ["Smart rate based on your real profit", "Separate pot, still FSCS protected", "Pay HMRC straight from the app"],
    link: { label: "How the tax pot works", to: "/tax-pot" },
    photo: "kenji",
    alt: "Kenji, a web developer, relaxing on his sofa at home and smiling at his phone",
    tone: "ink",
  },
  {
    id: "expenses",
    Icon: ReceiptIcon,
    tag: "Expenses",
    title: "Expenses sorted from a single photo",
    body: "Snap a receipt and Fennick reads it, matches the card payment and files it under the right HMRC category for you.",
    bullets: ["Receipts matched in seconds", "Mileage and use-of-home allowances built in", "Accountant access with one invite"],
    link: { label: "How expenses work", to: "/expenses" },
    photo: "ruth",
    alt: "Ruth, a florist, photographing a receipt with her phone at the counter of her shop",
    tone: "peach",
  },
];

export const securityCards: { Icon: IconType; title: string; body: string }[] = [
  { Icon: ShieldCheckIcon, title: "FSCS protected", body: "Balances up to £85,000 are protected through our partner bank, Calder Bank plc." },
  { Icon: LockIcon, title: "Freeze in one tap", body: "Lost your card at a market stall? Freeze it in the app and unfreeze it when it turns up." },
  { Icon: BellIcon, title: "Instant alerts", body: "Every payment in and out pings your phone within seconds, so nothing slips past you." },
  { Icon: FaceIdIcon, title: "Biometric log in", body: "Face ID, fingerprint and 3D Secure checks on every online card payment you make." },
];

export const homeFaqs = [
  {
    q: "Is Fennick a real business bank account for sole traders?",
    a: "Yes. You get a UK sort code and account number in your business name, a debit card and Apple Pay. Fennick Ltd is authorised by the FCA as an e-money institution, and your balance is held with Calder Bank plc and protected by the FSCS up to £85,000.",
  },
  {
    q: "How long does it take to open a business account online?",
    a: "About 8 minutes on your phone. You confirm who you are, tell us what your business does and choose a plan. Your account number is ready straight away and the card follows by post.",
  },
  {
    q: "Can I move my freelance income over from my personal account?",
    a: "Yes. Put your new account details on your next invoice and tell regular clients about the change. Most people keep the old account open for a month or two so late payments still arrive.",
  },
  {
    q: "How does the automatic tax pot work?",
    a: "You choose a percentage, or let Fennick suggest one from your profit so far. Each time a client pays you, that share moves into a separate pot. It stays yours, and you can change the rate or move money back at any time.",
  },
  {
    q: "Does Fennick work for limited companies as well?",
    a: "Not yet. Fennick is built around sole traders and Self Assessment. Limited companies need Corporation Tax and payroll tools that we would rather do properly than half finish.",
  },
];
