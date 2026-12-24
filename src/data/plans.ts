export type PlanId = "free" | "pro" | "studio";

export type Plan = { id: PlanId; name: string; monthly: number; blurb: string; cta: string; popular?: boolean };

export const plans: Plan[] = [
  { id: "free", name: "Free", monthly: 0, blurb: "For side projects and your first clients.", cta: "Start free" },
  { id: "pro", name: "Pro", monthly: 9, blurb: "For full-time freelancers who invoice every week.", cta: "Choose Pro", popular: true },
  { id: "studio", name: "Studio", monthly: 18, blurb: "For small studios with a team and a payroll.", cta: "Choose Studio" },
];

/** Paying yearly costs ten months. */
export const yearlyPrice = (plan: Plan) => plan.monthly * 10;

/** true = included, false = not included, text = the limit */
export const comparison: { feature: string; values: Record<PlanId, boolean | string> }[] = [
  { feature: "UK account number & sort code", values: { free: true, pro: true, studio: true } },
  { feature: "Invoices each month", values: { free: "5", pro: "Unlimited", studio: "Unlimited" } },
  { feature: "Automatic tax pot", values: { free: true, pro: true, studio: true } },
  { feature: "Receipt capture & matching", values: { free: false, pro: true, studio: true } },
  { feature: "Self Assessment export", values: { free: false, pro: true, studio: true } },
  { feature: "Free UK transfers", values: { free: "20 a month", pro: "Unlimited", studio: "Unlimited" } },
  { feature: "Team cards", values: { free: false, pro: false, studio: "Up to 4" } },
  { feature: "Cash deposits at the Post Office", values: { free: "£1.50 each", pro: "3 free a month", studio: "10 free a month" } },
];
