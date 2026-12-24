export const teams = ["Product", "Engineering", "Support"] as const;

export const roles: { title: string; team: (typeof teams)[number]; place: string; about: string; first: string[] }[] = [
  {
    title: "Product designer, invoicing",
    team: "Product",
    place: "Glasgow or remote in the UK",
    about: "Own the path from finished work to money in the account.",
    first: ["Sit with five freelancers while they send a real invoice", "Redraw how part payments are shown", "Ship one small fix in your first fortnight"],
  },
  {
    title: "Content designer, tax",
    team: "Product",
    place: "Remote in the UK",
    about: "Turn HMRC language into words people read once and understand.",
    first: ["Rewrite the payments on account screen", "Set up a yearly check of every figure we publish", "Edit two guides with an accountant"],
  },
  {
    title: "Mobile engineer",
    team: "Engineering",
    place: "Glasgow or remote in the UK",
    about: "Make the app feel instant, on a new phone and on a five-year-old one.",
    first: ["Halve the time it takes to open on slow signal", "Take over receipt capture", "Join the on-call rota after three months"],
  },
  {
    title: "Support specialist, weekends",
    team: "Support",
    place: "Glasgow",
    about: "Be the person who answers on a Saturday, with a clear reply and no script.",
    first: ["Answer your first chats with a buddy", "Learn the Self Assessment calendar by heart", "Tell the product team what keeps coming up"],
  },
];

export const hiring = [
  { step: "A short note", detail: "Tell us what you would fix first. No cover letter format." },
  { step: "A call, 30 minutes", detail: "With the person you would work with, not a screener." },
  { step: "A paid half day", detail: "One real problem, worked on together. You are paid whether or not you join." },
  { step: "An answer in 3 days", detail: "With reasons, either way." },
];
