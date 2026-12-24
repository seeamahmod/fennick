import type { PhotoName } from "./photos";

export type Story = {
  slug: string;
  name: string;
  trade: string;
  city: string;
  role: string;
  photo: PhotoName;
  alt: string;
  metric: string;
  quote: string;
  title: string;
  intro: string;
  plan: string;
  potRate: string;
  tradingSince: string;
  body: { heading: string; text: string[] }[];
  week: { when: string; what: string }[];
  feature: { label: string; to: string };
};

export const stories: Story[] = [
  {
    slug: "theo-adeyemi",
    name: "Theo Adeyemi",
    trade: "Wedding photographer",
    city: "London",
    role: "Wedding photographer, London",
    photo: "theo",
    alt: "Theo Adeyemi on a London street in a dark coat, a film camera hanging from his neck",
    metric: "Paid 11 days faster",
    quote: "Clients pay faster now the reminders go out without me. I stopped dreading the first of the month.",
    title: "How Theo stopped chasing couples for money",
    intro: "Theo shoots around thirty weddings a year. The photos were never the hard part. Asking newlyweds for the final balance was.",
    plan: "Pro",
    potRate: "25%",
    tradingSince: "2019",
    body: [
      {
        heading: "The awkward email",
        text: [
          "Every booking has two payments: a deposit when the date is held and a balance two weeks before the day. The balance used to be a polite email, then a less polite one, then a phone call to somebody choosing table flowers.",
          "Theo kept a list of who owed what in a notes app. On the first of each month he sat down with it, and by his own account did anything else first.",
        ],
      },
      {
        heading: "Letting the invoice do the asking",
        text: [
          "Now each booking has both invoices set up on the day the contract is signed. The balance goes out on its own. If it is not paid, a reminder follows after 3 days, then 7, then 14, in wording Theo wrote once.",
          "On average the balance lands 11 days earlier than it did before. The bigger change is that no conversation with a couple is about money any more.",
        ],
      },
      {
        heading: "What he would tell another photographer",
        text: ["Put the payment link in the first line, not under your signature. People pay from their phone on the bus. Give them something to tap."],
      },
    ],
    week: [
      { when: "Monday", what: "Checks which balances landed over the weekend. Usually that is the whole job." },
      { when: "Wednesday", what: "Sends deposit invoices for new enquiries, using last season's invoice as the template." },
      { when: "Saturday", what: "Shoots a wedding. The phone stays in the bag." },
    ],
    feature: { label: "See how invoicing works", to: "/invoicing" },
  },
  {
    slug: "priya-nair",
    name: "Priya Nair",
    trade: "Illustrator",
    city: "Manchester",
    role: "Illustrator, Manchester",
    photo: "priya",
    alt: "Priya Nair leaning on her drawing desk beside a window over Manchester",
    metric: "£5,980 saved for tax",
    quote: "My tax bill used to be a January panic. This year it was already sitting in the pot, waiting.",
    title: "How Priya made January boring",
    intro: "Priya draws book covers and festival posters. Her income arrives in lumps, and for years so did the tax bill.",
    plan: "Free",
    potRate: "22%",
    tradingSince: "2021",
    body: [
      {
        heading: "A good year that felt like a bad one",
        text: [
          "In her second year Priya landed a big publishing job in spring and spent the money by autumn. The bill in January came with something she had not heard of: payments on account, an advance towards the next year on top of the year just gone.",
          "She paid it with a credit card and spent six months clearing it.",
        ],
      },
      {
        heading: "Never seeing the money",
        text: [
          "Her fix was simple. When a client pays, 22% leaves for the tax pot before she has opened the notification. A £1,200 cover becomes £936 to live on and £264 she does not count as hers.",
          "By January the pot held £5,980. She paid HMRC, had a little left over and rolled it into the next year.",
        ],
      },
      {
        heading: "The free plan is enough",
        text: ["Priya sends three or four invoices a month, so she has never needed more than the five that the Free plan includes. The pot comes with every plan."],
      },
    ],
    week: [
      { when: "When a job lands", what: "The invoice goes out the same day, while the brief is still open on the desk." },
      { when: "When it is paid", what: "22% moves by itself. She looks at the smaller number and plans around that." },
      { when: "Once a quarter", what: "Compares the pot with the tax calculator and nudges the rate if the year is going better than planned." },
    ],
    feature: { label: "See how the tax pot works", to: "/tax-pot" },
  },
  {
    slug: "callum-reid",
    name: "Callum Reid",
    trade: "Furniture maker",
    city: "Leeds",
    role: "Furniture maker, Leeds",
    photo: "callum",
    alt: "Callum Reid in a waxed jacket at his workbench with sunlight coming through the workshop window",
    metric: "6 hours saved a month",
    quote: "I snap the timber receipt in the yard and it is matched before I am back in the van.",
    title: "How Callum emptied the receipt tin",
    intro: "Callum makes tables and built-in shelving. His accounts used to live in a biscuit tin on top of the bandsaw.",
    plan: "Pro",
    potRate: "24%",
    tradingSince: "2016",
    body: [
      {
        heading: "A tin full of faded paper",
        text: [
          "Thermal paper does not like sawdust or sunlight. By the time Callum sat down in January, half of the tin had faded to blank slips. He claimed for what he could read.",
          "He reckons a day a month went on sorting, guessing and ringing the timber yard for copies.",
        ],
      },
      {
        heading: "Doing it in the yard",
        text: [
          "Now the photo is taken before the receipt goes in a pocket. The amount is matched to the card payment and filed as stock and materials. If something could be personal, like fuel, Fennick asks once and remembers the answer.",
          "Trips to the yard are logged as business miles too, so the van finally counts for what it costs.",
        ],
      },
      {
        heading: "What changed for his accountant",
        text: ["She has her own read-only access and stopped sending Callum lists of questions in December. He bought her a small oak stool to say sorry for the tin."],
      },
    ],
    week: [
      { when: "Tuesday", what: "Timber yard. Two receipts, two photos, done before the van starts." },
      { when: "Thursday", what: "Delivery day. The invoice goes from the customer's driveway." },
      { when: "Friday", what: "Five minutes with a tea to answer anything Fennick was not sure about." },
    ],
    feature: { label: "See how expenses work", to: "/expenses" },
  },
  {
    slug: "isla-marsh",
    name: "Isla Marsh",
    trade: "Ceramicist",
    city: "Bristol",
    role: "Ceramicist, Bristol",
    photo: "isla",
    alt: "Isla Marsh in a clay-marked apron, smiling at her phone in front of shelves of glazed pots",
    metric: "1 account instead of 4",
    quote: "I used to have a jar for tax, an app for invoices and a feeling about the rest. Now it is one screen.",
    title: "How Isla worked out what was hers to spend",
    intro: "Isla sells tableware to shops and restaurants, and runs a class on Thursdays. Four kinds of income, one very vague idea of the total.",
    plan: "Pro",
    potRate: "20%",
    tradingSince: "2020",
    body: [
      {
        heading: "Rich on Friday, broke on Monday",
        text: [
          "Restaurant orders pay in one go, after weeks of clay, glaze and firing. When £1,240 arrived from Kiln & Co it looked like a very good Friday. Then the electricity bill for the kiln arrived.",
          "Her bank balance was never wrong. It was just answering a different question from the one she was asking.",
        ],
      },
      {
        heading: "One number that means something",
        text: [
          "Isla now keeps three things apart: tax, bills and what is left. The first two fill up by themselves. The third is the only number she looks at when a new glaze catches her eye.",
          "It is smaller than the old balance and far more relaxing.",
        ],
      },
      {
        heading: "Classes, tidied up",
        text: ["Class bookings come through a pay-by-link she reuses every month. Twelve places, twelve payments, no envelope of cash."],
      },
    ],
    week: [
      { when: "Monday", what: "Fires the kiln and pays suppliers from the bills pot." },
      { when: "Thursday", what: "Evening class. Places were paid for when they were booked." },
      { when: "Friday", what: "Pays herself the same amount every week, whatever kind of week it was." },
    ],
    feature: { label: "See the business account", to: "/business-account" },
  },
];

/** The three stories shown on the home page, in the design's order. */
export const homeStories = stories.slice(0, 3);
export const storyBySlug = (slug?: string) => stories.find((s) => s.slug === slug);
