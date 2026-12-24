export const helpTopics = ["Getting started", "Invoices", "Tax pot", "Expenses", "Cards and payments", "Plans"] as const;
export type HelpTopic = (typeof helpTopics)[number];

export const helpItems: { topic: HelpTopic; q: string; a: string }[] = [
  { topic: "Getting started", q: "Is Fennick a real bank?", a: "No. Fennick is a concept website made to show a design and build. The features are described as they would work in a finished product, but there is no bank, no app and no accounts behind them." },
  { topic: "Getting started", q: "What would I need to open an account?", a: "A UK address, photo ID and a phone with a camera. In the design, the whole thing takes about 8 minutes because the app asks one question per screen and reads your ID for you." },
  { topic: "Getting started", q: "Who is Fennick designed for?", a: "UK sole traders: freelancers, makers, tradespeople and anybody who files a Self Assessment return for their own business. It is not designed for limited companies." },
  { topic: "Getting started", q: "Can I use it alongside my personal account?", a: "Yes. Most people keep their personal account for home life and pay themselves into it once a month." },
  { topic: "Invoices", q: "When do reminders go out?", a: "By default 3, 7 and 14 days after the due date, at 9 in the morning. You can change the days, rewrite the wording or switch reminders off for one client." },
  { topic: "Invoices", q: "How many invoices can I send?", a: "Five a month on the Free plan and as many as you like on Pro and Studio. Drafts and cancelled invoices do not count." },
  { topic: "Invoices", q: "What if a client pays the wrong amount?", a: "The invoice is marked as part paid with the difference shown. You can ask for the rest in one tap or accept it and close the invoice." },
  { topic: "Tax pot", q: "What percentage should I choose?", a: "Start with the tax calculator. It gives you an amount for the year. Most sole traders without other income land between 10% and 30%, and a little extra covers payments on account." },
  { topic: "Tax pot", q: "Can I take money back out?", a: "At any time. It is your money. Fennick shows you how far the pot would fall below your estimated bill before you confirm." },
  { topic: "Tax pot", q: "Does the estimate include National Insurance?", a: "Yes, Class 4. It does not include student loan repayments, VAT or tax on other income." },
  { topic: "Expenses", q: "What makes a good receipt photo?", a: "The date, the total and the shop name, flat and in focus. If the paper is long, take two photos and join them." },
  { topic: "Expenses", q: "Can my accountant see everything?", a: "They get read-only access to transactions, invoices and receipts. They cannot move money. You can remove them whenever you like." },
  { topic: "Expenses", q: "Which mileage rate is used?", a: "The HMRC flat rate for the tax year of the trip. For cars and vans in 2026/27 that is 55p a mile for the first 10,000 business miles and 25p after that." },
  { topic: "Cards and payments", q: "I have lost my card. What do I do?", a: "Freeze it in the app first. If it turns up, unfreeze it. If not, order a new one from the same screen. This is a design concept, so if you have lost a real card, call the number on your own bank's website now." },
  { topic: "Cards and payments", q: "Can I pay in cash?", a: "At any Post Office. It costs £1.50 each time on Free. Pro includes 3 free deposits a month and Studio includes 10." },
  { topic: "Cards and payments", q: "How many transfers are free?", a: "20 a month on Free, with no limit on Pro and Studio. Money coming in never counts." },
  { topic: "Plans", q: "Can I change plan later?", a: "Yes, up or down. Upgrades start at once. Downgrades start at the end of the month you have paid for." },
  { topic: "Plans", q: "How much do I save by paying yearly?", a: "Two months. Pro is £90 a year instead of £108 and Studio is £180 instead of £216." },
];
