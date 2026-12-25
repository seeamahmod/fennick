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
  {
    slug: "tom-griffiths",
    name: "Tom Griffiths",
    trade: "Baker",
    city: "Cardiff",
    role: "Baker, Cardiff",
    photo: "tom",
    alt: "Tom Griffiths shaping dough on a floured steel bench under the skylights of his bakery",
    metric: "36 invoices on repeat",
    quote: "I bake through the night. The last thing I want on a Sunday is to type out nine invoices.",
    title: "How Tom got his Sundays back",
    intro: "Tom bakes bread for nine Cardiff cafés and has the loaves on their counters by seven. The paperwork used to wait until his only day off.",
    plan: "Pro",
    potRate: "20%",
    tradingSince: "2018",
    body: [
      {
        heading: "Nine cafés, nine habits",
        text: [
          "One café wanted a bill every week, one wanted it by post and one paid only when reminded in person, over the flapjacks. Tom wrote each invoice by hand on Sunday from a floury order book.",
          "He was not bad at it. He was asleep at the table for some of it.",
        ],
      },
      {
        heading: "An order that repeats itself",
        text: [
          "Most of his cafés take the same bread from week to week, so each one now has a repeat invoice. It goes out on Friday at noon. If somebody adds a tray of rolls, Tom changes that line on Thursday and leaves the rest alone.",
          "Nine cafés, four weeks, 36 invoices, and he types none of them from scratch. Reminders cover the slow payers, so the flapjacks are back to being flapjacks.",
        ],
      },
      {
        heading: "What he would tell another baker",
        text: ["Agree the order in writing, even if it is one line in a message. A repeat invoice is only as good as the order behind it."],
      },
    ],
    week: [
      { when: "Thursday", what: "Checks for changed orders before the first dough goes in the mixer." },
      { when: "Friday", what: "Nine invoices leave at noon. By then he is in bed." },
      { when: "Sunday", what: "Nothing. That was the whole point." },
    ],
    feature: { label: "See how invoicing works", to: "/invoicing" },
  },
  {
    slug: "ros-whitaker",
    name: "Ros Whitaker",
    trade: "Yoga teacher",
    city: "Brighton",
    role: "Yoga teacher, Brighton",
    photo: "ros",
    alt: "Ros Whitaker sitting on a yellow chair in a wooden-floored studio, a rolled mat behind her",
    metric: "£120 left after the tax bill",
    quote: "It was only two classes a week. I had no idea my pension changed the tax on every one of them.",
    title: "How Ros learned what two classes really earn",
    intro: "Ros retired from teaching geography and started teaching yoga. Same early mornings, better floors, and a tax return she had never needed before.",
    plan: "Free",
    potRate: "20%",
    tradingSince: "2023",
    body: [
      {
        heading: "The allowance was already spent",
        text: [
          "Ros had read that the first £12,570 of income is free of Income Tax, and her classes bring in far less than that. What she missed is that the allowance covers everything together, and her teacher's pension had already used it up.",
          "So what she makes from yoga is taxed at 20% from the first pound. The calculator could not tell her that, because it only looks at the business. A friend who does accounts could.",
        ],
      },
      {
        heading: "One fifth, every time",
        text: [
          "She set the pot to 20% and stopped thinking about it. Last year her classes took £5,400, so £1,080 went into the pot.",
          "After £600 of hall hire her profit was £4,800 and the tax on it was £960. That left £120, which became a new set of blocks and a decent lunch.",
        ],
      },
      {
        heading: "What she tells other late starters",
        text: ["If you have a pension or a job as well, ask somebody how the two add up before you pick a rate. It is a short question, and January is a bad time to ask it."],
      },
    ],
    week: [
      { when: "Tuesday", what: "Morning class by the sea. Places are paid through a link, so nobody hunts for change in a mat bag." },
      { when: "Thursday", what: "Evening class, then she sends one invoice to the community centre that books her." },
      { when: "Month end", what: "Pays for the hall and looks at the pot. It takes less time than the kettle." },
    ],
    feature: { label: "See how the tax pot works", to: "/tax-pot" },
  },
  {
    slug: "leon-baptiste",
    name: "Leon Baptiste",
    trade: "Plant grower",
    city: "Norwich",
    role: "Plant grower, Norwich",
    photo: "leon",
    alt: "Leon Baptiste in a felt hat and an orange apron, smiling between potted herbs in his greenhouse",
    metric: "£1,045 of mileage claimed",
    quote: "I knew the van cost me money. I did not know every trip to market was worth writing down.",
    title: "How Leon's van started to pull its weight",
    intro: "Leon raises herbs and salad plants under glass outside Norwich and sells them at three markets. Half of the job is growing. The other half is driving.",
    plan: "Pro",
    potRate: "18%",
    tradingSince: "2022",
    body: [
      {
        heading: "A glovebox of fuel receipts",
        text: [
          "With his old van Leon kept every fuel receipt and claimed a share of them, which meant working out how much of each tank was plants and how much was his sister's sofa. He guessed low, to be safe.",
          "The van had always been his biggest cost, and it was the one he knew least about.",
        ],
      },
      {
        heading: "Miles instead of litres",
        text: [
          "When a newer van arrived in April he chose the HMRC flat rate for it: 55p for each of the first 10,000 business miles in 2026/27. It covers fuel, insurance and servicing, so the glovebox is empty. The one catch is that he has to stay with the flat rate for as long as he uses that van.",
          "Since then he has logged 1,900 miles between the greenhouse and his markets. That is £1,045 to take off his profit before tax.",
        ],
      },
      {
        heading: "Coins, too",
        text: ["Market customers still like cash. Leon pays it in at the Post Office on Monday, along with a parcel or two, and it sits next to the card sales in the same list."],
      },
    ],
    week: [
      { when: "Monday", what: "Pays in the weekend's cash, then waters everything twice." },
      { when: "Wednesday", what: "Buys compost and trays. The receipt is photographed on the bonnet." },
      { when: "Saturday", what: "Market day. The mileage is logged before the gazebo is up." },
    ],
    feature: { label: "See how expenses work", to: "/expenses" },
  },
  {
    slug: "nadine-costa",
    name: "Nadine Costa",
    trade: "Sound engineer",
    city: "Glasgow",
    role: "Sound engineer, Glasgow",
    photo: "nadine",
    alt: "Nadine Costa in a denim jacket, standing beside the mixing desk in her Glasgow studio",
    metric: "£1,056 gap found in time",
    quote: "I moved the studio, the piano and the cat. It never crossed my mind that my tax had moved as well.",
    title: "How Nadine caught up with Scottish tax",
    intro: "Nadine records bands by day and podcasts by night. When she moved from Newcastle to Glasgow she kept her clients, her prices and, by mistake, her tax rate.",
    plan: "Pro",
    potRate: "23%",
    tradingSince: "2017",
    body: [
      {
        heading: "Same work, different bands",
        text: [
          "Income Tax on what you earn from work has its own bands in Scotland, and what counts is where you live, not where your clients are. Nadine found out from a drummer.",
          "She put her expected profit of £48,000 into the calculator twice. For 2026/27 the Income Tax came to £7,086 for England and £8,142 for Scotland. The gap is £1,056, and her pot had been filling for the smaller number.",
        ],
      },
      {
        heading: "Three points on the dial",
        text: [
          "She moved the pot from 20% to 23% in May, while most of the year's invoices were still to come. Spread over that many payments she hardly felt it.",
          "National Insurance did not change, because Class 4 is the same across the UK. That was one less thing to look up.",
        ],
      },
      {
        heading: "What she would tell anyone moving house",
        text: ["Put tax on the same list as the broadband and the council tax. It takes a minute to check and a lot longer to find a thousand pounds in January."],
      },
    ],
    week: [
      { when: "Monday", what: "Invoices last week's sessions, with the purchase order number for the two clients who insist on one." },
      { when: "Wednesday", what: "Podcast night. Three shows, one repeat invoice each." },
      { when: "Friday", what: "Looks at who has paid, then turns the phone off and the monitors up." },
    ],
    feature: { label: "Compare tax in Scotland", to: "/tax-calculator" },
  },
];

export const storyBySlug = (slug?: string) => stories.find((s) => s.slug === slug);
