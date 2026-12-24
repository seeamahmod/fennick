import type { PhotoName } from "./photos";

export const categories = ["Tax", "VAT", "Money", "Invoicing", "Expenses"] as const;
export type Category = (typeof categories)[number];

export type GuideSection = {
  heading: string;
  text?: string[];
  list?: string[];
  steps?: string[];
  table?: { head: string[]; rows: string[][] };
  tip?: string;
};

export type Guide = {
  slug: string;
  category: Category;
  minutes: number;
  title: string;
  linkLabel: string;
  summary: string;
  /** Search result title and description */
  seoTitle: string;
  seoDescription: string;
  photo: PhotoName;
  alt: string;
  intro: string;
  keyFacts: { label: string; value: string }[];
  sections: GuideSection[];
  checklist?: string[];
  sources: { label: string; href: string }[];
  next: { label: string; to: string };
};

/** Date on which every figure below was compared with GOV.UK. */
export const factsChecked = "24 December 2026";

export const guides: Guide[] = [
  {
    slug: "self-assessment-2027-deadlines",
    category: "Tax",
    minutes: 8,
    title: "Self Assessment 2027: every deadline and what to file",
    linkLabel: "Read the Self Assessment guide",
    summary: "Registration dates, payments on account and the 31 January deadline explained in plain English, with a checklist you can tick off in the app.",
    seoTitle: "Self Assessment 2027: deadlines and what to file | Fennick",
    seoDescription: "Every Self Assessment deadline for sole traders in 2027: registration, online filing, payments on account, penalties and a checklist you can tick off.",
    photo: "desk",
    alt: "Wooden desk with a laptop, a calculator, a notebook of handwritten sums, glasses and a coffee",
    intro:
      "The return due in January 2027 covers the tax year from 6 April 2025 to 5 April 2026. That gap between earning and paying is what catches people out. Here are the dates, in order, and what each one asks of you.",
    keyFacts: [
      { label: "Tax year covered", value: "2025/26" },
      { label: "File online by", value: "31 January 2027" },
      { label: "Pay by", value: "31 January 2027" },
      { label: "Second payment on account", value: "31 July 2027" },
    ],
    sections: [
      {
        heading: "The dates that matter",
        text: ["All deadlines are at 11:59pm on the day. If you are reading this after the autumn dates, the January ones still apply to you."],
        table: {
          head: ["Date", "What it is"],
          rows: [
            ["5 October 2026", "Tell HMRC you need to file, if you have not sent a return before"],
            ["31 October 2026", "HMRC must have your paper return"],
            ["30 December 2026", "Submit online if you want the bill collected through a PAYE tax code"],
            ["31 January 2027", "Submit online and pay what you owe"],
            ["31 July 2027", "Pay the second payment on account, if you have one"],
          ],
        },
      },
      {
        heading: "If you missed the October registration date",
        text: [
          "Register anyway, today. HMRC will write to you with a filing deadline, usually three months from the date on the letter. The payment date does not move, though: the tax is still due by 31 January 2027.",
          "You need a Unique Taxpayer Reference before you can file. It arrives after you register, so leave time for it.",
        ],
      },
      {
        heading: "What goes on the return",
        text: ["For most sole traders the return comes down to two numbers and a few extras."],
        list: [
          "Turnover: everything your business invoiced or was paid in the year, before costs",
          "Allowable expenses: what you spent to do that work",
          "Other income, such as a part-time job, rent, savings interest or dividends",
          "Pension contributions, Gift Aid and student loan plan, if you have them",
        ],
        tip: "If your business income was small, compare your real costs with the £1,000 trading allowance. You can use one or the other, not both.",
      },
      {
        heading: "Why the first bill can feel too big",
        text: [
          "If your last bill was £1,000 or more and less than 80% of your tax was collected another way, such as through PAYE, HMRC asks for payments on account. Each one is half of last year's bill, paid towards the next.",
          "In your first January you can therefore pay a full year of tax plus half of another. Say your bill for the year is £4,000. On 31 January 2027 you would pay £4,000 plus a £2,000 payment on account, then a further £2,000 on 31 July.",
        ],
      },
      {
        heading: "What happens if you are late",
        table: {
          head: ["How late", "Late return", "Late payment"],
          rows: [
            ["1 day", "£100", "Interest starts"],
            ["30 days", "", "5% of the unpaid tax"],
            ["3 months", "£10 a day, up to £900", ""],
            ["6 months", "5% of the tax due or £300, whichever is more", "Another 5%"],
            ["12 months", "Another 5% or £300, whichever is more", "Another 5%"],
          ],
        },
        text: ["File on time even if you cannot pay yet. The two penalties are separate, and you can ask HMRC about paying in instalments."],
      },
      {
        heading: "Keep the paperwork",
        text: ["Hold on to records for at least 5 years after the 31 January deadline. For the 2025/26 return that means until the end of January 2032. Digital copies are fine as long as they can be read."],
      },
    ],
    checklist: [
      "I have my Unique Taxpayer Reference",
      "My Government Gateway login works",
      "Every invoice from 6 April 2025 to 5 April 2026 is on my list",
      "My expenses are sorted into categories",
      "I have figures for any other income",
      "I know whether payments on account apply to me",
      "The money is set aside",
    ],
    sources: [
      { label: "GOV.UK: Self Assessment deadlines", href: "https://www.gov.uk/self-assessment-tax-returns/deadlines" },
      { label: "GOV.UK: Penalties", href: "https://www.gov.uk/self-assessment-tax-returns/penalties" },
      { label: "GOV.UK: Payments on account", href: "https://www.gov.uk/understand-self-assessment-bill/payments-on-account" },
    ],
    next: { label: "Estimate your bill", to: "/tax-calculator" },
  },
  {
    slug: "vat-registration-freelancers",
    category: "VAT",
    minutes: 6,
    title: "Do I need to register for VAT as a freelancer?",
    linkLabel: "Read the VAT guide",
    summary: "The £90,000 threshold, the rolling 12 months that trip people up, and when it pays to register before you have to.",
    seoTitle: "Do I need to register for VAT as a freelancer? | Fennick",
    seoDescription: "When a UK sole trader must register for VAT: the £90,000 threshold, the rolling 12-month test, the 30-day rule and the case for registering early.",
    photo: "ellie",
    alt: "Ellie, a candle maker, packing an order at a wooden table in her studio",
    intro: "Most freelancers never need to. But the test is not about your tax year or your profit, and the clock can start without you noticing.",
    keyFacts: [
      { label: "Threshold", value: "£90,000 turnover" },
      { label: "Measured over", value: "Any 12 months in a row" },
      { label: "Time to register", value: "30 days" },
      { label: "Based on", value: "Sales, not profit" },
    ],
    sections: [
      {
        heading: "The two tests",
        text: ["You must register if either of these is true."],
        list: [
          "Looking back: your taxable turnover for the last 12 months has gone over £90,000",
          "Looking forward: you expect it to go over £90,000 in the next 30 days alone",
        ],
        tip: "Taxable turnover means the total value of what you sold that is not exempt from VAT. Costs do not come off it.",
      },
      {
        heading: "It is a rolling year, so check every month",
        text: [
          "The 12 months are not April to April or January to December. At the end of each month, add up that month and the 11 before it. One large project can push you over even in a quiet tax year.",
          "Example: you go over the limit on 15 July. You must register by 30 August, and your registration takes effect on 1 September. From that date you charge VAT.",
        ],
      },
      {
        heading: "If you only went over once",
        text: ["A one-off spike does not always mean registering. You can ask HMRC for an exception if you can show your turnover will drop back. Ask within the same 30 days, not after a reminder."],
      },
      {
        heading: "Registering by choice",
        text: ["You can register below the threshold. Whether it helps depends mostly on who pays you."],
        table: {
          head: ["Your clients are mostly", "Registering early tends to"],
          rows: [
            ["VAT-registered businesses", "Cost them nothing, and lets you reclaim VAT on your own costs"],
            ["Members of the public", "Make you more expensive, or eat into what you keep"],
            ["Small businesses under the threshold", "Make you more expensive, as they cannot reclaim it"],
          ],
        },
      },
      {
        heading: "What changes once you are in",
        list: [
          "You add VAT to your invoices and show it separately, with your VAT number",
          "You keep digital records and send VAT returns, normally every quarter",
          "The VAT you collect was never yours, so keep it apart from your spending money",
        ],
      },
      {
        heading: "Registering late",
        text: ["You owe the VAT from the date you should have registered, even if you did not charge it to your clients. There can be a penalty too. If you think the date has passed, register now and work out the amount afterwards."],
      },
    ],
    sources: [{ label: "GOV.UK: Register for VAT", href: "https://www.gov.uk/register-for-vat" }],
    next: { label: "What a UK invoice must include", to: "/guides/what-a-uk-invoice-must-include" },
  },
  {
    slug: "how-to-pay-yourself-sole-trader",
    category: "Money",
    minutes: 5,
    title: "How to pay yourself as a sole trader",
    linkLabel: "Read the pay yourself guide",
    summary: "You do not need payroll, but you do need a plan. A simple way to turn uneven income into a regular wage.",
    seoTitle: "How to pay yourself as a sole trader | Fennick",
    seoDescription: "Sole traders take drawings, not a salary. How tax works on what you take, how much to leave behind, and how to pay yourself a steady wage each month.",
    photo: "graham",
    alt: "Graham, a consultant, taking a call on a canal towpath on a bright day",
    intro: "As a sole trader, you and the business are the same person in law. There is no salary to run. You move money from the business account to your own whenever you like. The hard part is knowing how much.",
    keyFacts: [
      { label: "What it is called", value: "Drawings" },
      { label: "Payroll needed", value: "No" },
      { label: "Taxed on", value: "Profit, not drawings" },
      { label: "Personal allowance", value: "£12,570 (2026/27)" },
    ],
    sections: [
      {
        heading: "You are taxed on profit, not on what you take",
        text: [
          "If your business makes £35,000 profit, that is what HMRC taxes. It makes no difference whether you moved £20,000 to your own account or all of it. Drawings are not an expense and do not lower your bill.",
          "So leaving money in the business account does not save tax. It just gives you a cushion, which is a good reason on its own.",
        ],
      },
      {
        heading: "A wage in four steps",
        steps: [
          "Move tax out of every payment as it arrives. Our calculator gives you a starting percentage.",
          "Add up a normal month of business costs and keep two months of them in the account.",
          "Look at your last 12 months. Take the average of what was left, then knock off 10%.",
          "Pay yourself that amount on the same day each month, by standing order.",
        ],
        tip: "New to freelancing and no 12 months to look at? Base it on your three quietest months so far.",
      },
      {
        heading: "What to do in a good month",
        text: ["Leave the wage alone. Let the extra build up until you have three months of pay in reserve. After that, treat what is left as a bonus once a quarter. A good month is often a quiet month paid in advance."],
      },
      {
        heading: "What to do in a bad one",
        text: ["The reserve pays your wage. If you have dipped into it three months in a row, that is a sign to change the number, or your prices, rather than to keep hoping. Do not borrow from the tax money. It has a date on it."],
      },
      {
        heading: "Keep two accounts",
        text: ["You are not legally required to have a separate business account as a sole trader, although many personal accounts do not allow business use in their terms. Separate accounts make it obvious which money is which, and save hours when the return is due."],
      },
    ],
    sources: [
      { label: "GOV.UK: Income Tax rates", href: "https://www.gov.uk/income-tax-rates" },
      { label: "GOV.UK: Expenses if you are self-employed", href: "https://www.gov.uk/expenses-if-youre-self-employed" },
    ],
    next: { label: "Find your set-aside rate", to: "/tax-calculator" },
  },
  {
    slug: "making-tax-digital-sole-traders",
    category: "Tax",
    minutes: 4,
    title: "Making Tax Digital for sole traders: when it reaches you",
    linkLabel: "Read the Making Tax Digital guide",
    summary: "Quarterly updates have started for some sole traders. Check your start date and what you will have to send.",
    seoTitle: "Making Tax Digital for sole traders explained | Fennick",
    seoDescription: "When Making Tax Digital for Income Tax starts for you, the £50,000, £30,000 and £20,000 income limits, quarterly update deadlines and what to send.",
    photo: "kenji",
    alt: "Kenji, a web developer, on his sofa checking figures on his phone",
    intro: "Making Tax Digital for Income Tax replaces the once-a-year scramble with digital records and a short update every three months. It is arriving in stages, based on how much you take in.",
    keyFacts: [
      { label: "Over £50,000", value: "From 6 April 2026" },
      { label: "Over £30,000", value: "From 6 April 2027" },
      { label: "Over £20,000", value: "From 6 April 2028" },
      { label: "Updates", value: "Four a year" },
    ],
    sections: [
      {
        heading: "Find your start date",
        text: ["The limit looks at qualifying income: your total from self-employment and property before expenses. HMRC takes it from a return you have already filed."],
        table: {
          head: ["Qualifying income", "In tax year", "You start on"],
          rows: [
            ["Over £50,000", "2024/25", "6 April 2026"],
            ["Over £30,000", "2025/26", "6 April 2027"],
            ["Over £20,000", "2026/27", "6 April 2028"],
          ],
        },
        tip: "The return you file by 31 January 2027 is the one that decides whether you start in April 2027.",
      },
      {
        heading: "What a quarterly update is",
        text: [
          "A summary, not a tax return. Your software adds up income and expenses by category for the year so far and sends the totals. HMRC does not receive your individual receipts or invoices.",
          "You send one for each business, even if nothing happened in the quarter.",
        ],
      },
      {
        heading: "The four deadlines",
        table: {
          head: ["Update covers up to", "Send it by"],
          rows: [
            ["5 July", "7 August"],
            ["5 October", "7 November"],
            ["5 January", "7 February"],
            ["5 April", "7 May"],
          ],
        },
      },
      {
        heading: "Getting ready without changing your life",
        list: ["Record income and costs as they happen, in software or a spreadsheet that works with it", "Photograph receipts on the day", "Check that whatever you use is on HMRC's list of compatible software", "Agree with your accountant who presses send"],
      },
    ],
    sources: [
      { label: "GOV.UK: Check if you need to use Making Tax Digital", href: "https://www.gov.uk/guidance/check-if-youre-eligible-for-making-tax-digital-for-income-tax" },
      { label: "GOV.UK: Send quarterly updates", href: "https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/send-quarterly-updates" },
    ],
    next: { label: "Keep receipts as you go", to: "/expenses" },
  },
  {
    slug: "allowable-expenses-sole-traders",
    category: "Expenses",
    minutes: 4,
    title: "Allowable expenses: what a sole trader can claim",
    linkLabel: "Read the expenses guide",
    summary: "The categories HMRC accepts, the flat rates for mileage and working from home, and how to split mixed costs fairly.",
    seoTitle: "Allowable expenses for UK sole traders | Fennick",
    seoDescription: "What UK sole traders can claim: HMRC expense categories, the 55p mileage rate for 2026/27, working from home flat rates and how to split mixed costs.",
    photo: "ruth",
    alt: "Ruth, a florist, at the counter of her flower shop with a receipt and her phone",
    intro: "An allowable expense is something you paid for to run the business. Each pound you claim is a pound you are not taxed on, so it is worth getting right and not worth stretching.",
    keyFacts: [
      { label: "Car or van", value: "55p a mile, first 10,000" },
      { label: "After that", value: "25p a mile" },
      { label: "Motorcycle", value: "24p a mile" },
      { label: "Working from home", value: "£10 to £26 a month" },
    ],
    sections: [
      {
        heading: "The main categories",
        table: {
          head: ["Category", "For example"],
          rows: [
            ["Office costs", "Stationery, phone bills, software"],
            ["Travel", "Fuel, parking, train and bus fares"],
            ["Clothing", "Uniforms and protective wear, not everyday clothes"],
            ["Staff", "Wages and subcontractors"],
            ["Stock and materials", "Timber, flowers, clay"],
            ["Financial costs", "Insurance and bank charges"],
            ["Premises", "Heating, lighting, business rates"],
            ["Marketing", "Your website and advertising"],
            ["Training", "Courses related to the work you already do"],
          ],
        },
      },
      {
        heading: "Costs you share with yourself",
        text: ["When something is part business and part personal, claim the business part. If your phone bill for the year is £200 and £130 of it was personal calls, you claim £70. Any fair method works, as long as you can explain it and use it every time."],
      },
      {
        heading: "Mileage: the flat rate went up in April 2026",
        text: [
          "Instead of working out fuel, insurance and servicing, you can claim a flat rate per business mile. For cars and vans it is 55p for the first 10,000 miles in the tax year and 25p after that. For miles driven before 6 April 2026 the first rate was 45p.",
          "So for the return due in January 2027 you use 45p, and for the current year you use 55p.",
        ],
        tip: "Travel between home and a regular place of work is commuting and does not count.",
      },
      {
        heading: "Working from home",
        text: ["If you work at home for 25 hours or more a month, there is a flat rate for that too. It does not include phone or internet, which you claim separately."],
        table: {
          head: ["Hours at home each month", "Flat rate"],
          rows: [
            ["25 to 50", "£10"],
            ["51 to 100", "£18"],
            ["101 or more", "£26"],
          ],
        },
      },
      {
        heading: "What you cannot claim",
        list: ["Money you take out for yourself", "Entertaining clients", "Fines, including parking tickets", "Anything at all, if you use the £1,000 trading allowance instead"],
      },
    ],
    sources: [
      { label: "GOV.UK: Expenses if you are self-employed", href: "https://www.gov.uk/expenses-if-youre-self-employed" },
      { label: "GOV.UK: Simplified expenses for vehicles", href: "https://www.gov.uk/simpler-income-tax-simplified-expenses/vehicles" },
      { label: "GOV.UK: Simplified expenses for working from home", href: "https://www.gov.uk/simpler-income-tax-simplified-expenses/working-from-home" },
    ],
    next: { label: "Work out your mileage claim", to: "/expenses#claims" },
  },
  {
    slug: "late-invoice-what-to-do",
    category: "Invoicing",
    minutes: 3,
    title: "A client has not paid: what to do and when",
    linkLabel: "Read the late payment guide",
    summary: "A calm timetable for chasing a late invoice, and the interest and fixed charges the law lets you add.",
    seoTitle: "Late invoice? What UK freelancers can do | Fennick",
    seoDescription: "How to chase an unpaid invoice in the UK: when it counts as late, what to write, statutory interest, and the £40, £70 and £100 fixed recovery charges.",
    photo: "mairi",
    alt: "Mairi, a copywriter, writing an email on her laptop at a cafe window in Edinburgh",
    intro: "Most late invoices are forgotten, not refused. Start friendly, be specific and get firmer on a schedule you decided in advance.",
    keyFacts: [
      { label: "No date agreed", value: "Late after 30 days" },
      { label: "Statutory interest", value: "8% plus base rate" },
      { label: "Fixed charge", value: "£40, £70 or £100" },
      { label: "Applies to", value: "Business customers" },
    ],
    sections: [
      {
        heading: "When is it late?",
        text: ["If you agreed a date, it is late the day after. If you did not, it is late 30 days after the client received the invoice or you finished the work, whichever came last. Between businesses, terms are usually up to 60 days."],
      },
      {
        heading: "A timetable that works",
        steps: [
          "Day 3: a short note. Assume it was missed. Attach the invoice again and put the payment link first.",
          "Day 7: ask a question they have to answer, such as which day it will be paid.",
          "Day 14: phone them. Then confirm what was said by email.",
          "Day 30: send a final letter that states the total, any interest and the date you will take it further.",
        ],
      },
      {
        heading: "What you can add",
        text: ["When the client is a business, the law lets you charge interest of 8% above the Bank of England base rate, unless your contract sets another rate. You can also charge a fixed sum once per late payment."],
        table: {
          head: ["Amount owed", "Fixed charge"],
          rows: [
            ["Under £1,000", "£40"],
            ["£1,000 to £9,999.99", "£70"],
            ["£10,000 or more", "£100"],
          ],
        },
        tip: "If you add interest, send a new invoice that shows it. You do not have to charge it. Mentioning it is often enough.",
      },
      {
        heading: "If nothing works",
        text: ["You can ask for mediation or make a court claim for money you are owed. Keep the contract, the invoice and every message together, because that is your case."],
      },
    ],
    sources: [
      { label: "GOV.UK: When a payment becomes late", href: "https://www.gov.uk/late-commercial-payments-interest-debt-recovery/when-a-payment-becomes-late" },
      { label: "GOV.UK: Charging interest", href: "https://www.gov.uk/late-commercial-payments-interest-debt-recovery/charging-interest-commercial-debt" },
      { label: "GOV.UK: Claim debt recovery costs", href: "https://www.gov.uk/late-commercial-payments-interest-debt-recovery/claim-debt-recovery-costs" },
    ],
    next: { label: "Let reminders do the chasing", to: "/invoicing" },
  },
  {
    slug: "what-a-uk-invoice-must-include",
    category: "Invoicing",
    minutes: 3,
    title: "What a UK invoice must include",
    linkLabel: "Read the invoice guide",
    summary: "Nine things every invoice needs, two more for sole traders, and small changes that get you paid sooner.",
    seoTitle: "What a UK invoice must include: a checklist | Fennick",
    seoDescription: "The legal checklist for a UK freelance invoice: the nine details every invoice needs, what sole traders must add, and small tweaks that get you paid.",
    photo: "theo",
    alt: "Theo, a photographer, on a London street between jobs",
    intro: "An invoice does not need to look clever. It needs to answer every question the person paying it might have, so they have no reason to put it aside.",
    keyFacts: [
      { label: "Must say", value: "Invoice" },
      { label: "Number", value: "Unique every time" },
      { label: "Dates", value: "Supply and invoice" },
      { label: "VAT", value: "Only if registered" },
    ],
    sections: [
      {
        heading: "Every invoice needs these",
        list: [
          "A unique number",
          "Your name, address and contact details",
          "Your customer's name and address",
          "A clear description of what you are charging for",
          "The date you supplied the goods or did the work",
          "The date of the invoice",
          "The amount for each item",
          "The VAT amount, if it applies",
          "The total owed",
        ],
      },
      {
        heading: "Sole traders add two more",
        list: ["Your own name, as well as any business name you trade under", "An address where legal documents can be delivered, if you use a business name"],
      },
      {
        heading: "Not required, but it gets you paid",
        list: [
          "The due date written as a date, not as '30 days'",
          "The purchase order number, if your client uses them",
          "One payment link near the top",
          "The name of the person who approved the work",
        ],
        tip: "Number your invoices in one sequence and never reuse a number, even for one you cancelled.",
      },
    ],
    sources: [{ label: "GOV.UK: Invoices, what they must include", href: "https://www.gov.uk/invoicing-and-taking-payment-from-customers/invoices-what-they-must-include" }],
    next: { label: "Try the invoice builder", to: "/invoicing#builder" },
  },
  {
    slug: "payments-on-account-explained",
    category: "Tax",
    minutes: 3,
    title: "Payments on account, explained with real numbers",
    linkLabel: "Read the payments on account guide",
    summary: "Why your first big tax bill is one and a half times what you expected, and how to plan for it.",
    seoTitle: "Payments on account explained with examples | Fennick",
    seoDescription: "Why HMRC asks sole traders for tax in advance, who has to pay, how each payment is worked out, a worked three-year example and how to reduce them.",
    photo: "priya",
    alt: "Priya, an illustrator, thinking at her desk with sketchbooks around her",
    intro: "Payments on account are advance payments towards your next bill. Nobody warns you about them in your first year, and they arrive on the same day as the bill you did expect.",
    keyFacts: [
      { label: "Applies if you owed", value: "£1,000 or more" },
      { label: "Each payment", value: "Half of last year's tax" },
      { label: "Due", value: "31 January and 31 July" },
      { label: "To reduce them", value: "Form SA303 or online" },
    ],
    sections: [
      {
        heading: "Who has to pay them",
        text: ["You do, unless your last bill was under £1,000, or more than 80% of your tax was already collected another way, for example through a job. Class 4 National Insurance is included in the sum. Student loan repayments are not."],
      },
      {
        heading: "Three years of a growing business",
        text: ["Suppose your tax is £3,000 in the first year, £4,000 in the second and £4,400 in the third."],
        table: {
          head: ["Date", "What you pay", "Amount"],
          rows: [
            ["January, after year 1", "£3,000 bill plus £1,500 in advance", "£4,500"],
            ["July", "Second advance payment", "£1,500"],
            ["January, after year 2", "£1,000 still owed plus £2,000 in advance", "£3,000"],
            ["July", "Second advance payment", "£2,000"],
            ["January, after year 3", "£400 still owed plus £2,200 in advance", "£2,600"],
          ],
        },
        tip: "The first January is the hard one. After that the payments even out.",
      },
      {
        heading: "How to be ready",
        text: ["In your first year, save one and a half times the rate the calculator gives you. If that is not possible, save what you can and know the date. A shortfall you see in October is a problem you can solve."],
      },
      {
        heading: "Asking to pay less",
        text: ["If this year is going worse than last year, you can ask HMRC to reduce the payments, online or with form SA303. Be realistic: if you reduce them too far, you pay interest on the difference."],
      },
    ],
    sources: [{ label: "GOV.UK: Payments on account", href: "https://www.gov.uk/understand-self-assessment-bill/payments-on-account" }],
    next: { label: "See how the tax pot works", to: "/tax-pot" },
  },
];

export const guideBySlug = (slug?: string) => guides.find((g) => g.slug === slug);
