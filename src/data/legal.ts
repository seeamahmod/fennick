export type LegalPage = { path: string; title: string; updated: string; summary: string; sections: { heading: string; text: string[]; list?: string[] }[] };

const updated = "24 December 2026";

export const legalPages: LegalPage[] = [
  {
    path: "/privacy",
    title: "Privacy",
    updated,
    summary: "This website does not collect personal information. The details are below, and they are short because there is not much to say.",
    sections: [
      {
        heading: "What we collect",
        text: ["Nothing you type into a form leaves your browser. The contact, open account and app forms check that the fields are filled in, show a result and forget what you wrote when you leave the page.", "There is no analytics, no advertising and no tracking pixel."],
      },
      {
        heading: "What stays on your device",
        text: ["If you tick items on a guide checklist, your browser remembers them in its local storage, so the list is still there when you come back. It is not shared with anyone. Clear your browser's site data to remove it."],
      },
      { heading: "Server logs", text: ["Like any website, this one is delivered by a hosting company. Its servers may keep a short record of requests, such as IP address, time and page, to keep the service running and safe. We do not use those records to identify you."] },
      { heading: "Links to other sites", text: ["Guides link to GOV.UK and similar sources. They open in a new tab and have their own privacy notices."] },
      { heading: "Your rights", text: ["UK data protection law gives you the right to see, correct and delete personal data that an organisation holds about you. We hold none. If you have a concern about how any organisation uses your data, you can contact the Information Commissioner's Office."] },
    ],
  },
  {
    path: "/terms",
    title: "Terms of use",
    updated,
    summary: "Fennick is a design project. You are welcome to look round. Please do not treat it as a bank or as advice.",
    sections: [
      {
        heading: "What this website is",
        text: ["Fennick is a concept website, designed and developed by Seeam Ahmod. It is not a bank, an e-money institution or a payment service. It is not authorised or regulated by the Financial Conduct Authority."],
        list: ["You cannot open an account here", "You cannot send, receive or store money here", "Prices, ratings, reviews, people and company details are illustrative"],
      },
      { heading: "Tax figures and guides", text: ["The calculator and guides use rates and dates published on GOV.UK and checked on the date shown. They are general information and not tax, legal or financial advice. Rules change and your situation may differ, so check with HMRC or a qualified accountant before you act."] },
      { heading: "Using the site", text: ["Please do not use the site to mislead anyone, for example by presenting it as a working bank, or try to break or overload it."] },
      { heading: "Code and images", text: ["The source code is available under the MIT licence. The name, copy and photographs are part of the concept and are not covered by that licence."] },
      { heading: "Responsibility", text: ["The site is provided as it is. We try to keep it correct and available, but do not promise either. Nothing in these terms limits any right you have by law."] },
    ],
  },
  {
    path: "/cookies",
    title: "Cookies",
    updated,
    summary: "This website sets no cookies, which is why you did not see a banner.",
    sections: [
      { heading: "Cookies we use", text: ["None. There is no analytics, no embedded video and no social plug-in that could set one."] },
      { heading: "Local storage", text: ["One feature uses your browser's local storage: the tick boxes in a guide checklist. The entry holds the text of the items you ticked. It is only written when you tick something, and only this site can read it."] },
      { heading: "How to remove it", text: ["Untick the items, or clear the data for this site in your browser settings. Everything else keeps working."] },
      { heading: "If this changes", text: ["If the site ever needs a cookie that is not essential, it will ask you first."] },
    ],
  },
  {
    path: "/accessibility",
    title: "Accessibility",
    updated,
    summary: "The aim is WCAG 2.2 level AA: usable with a keyboard, a screen reader, large text or reduced motion.",
    sections: [
      {
        heading: "What has been done",
        text: ["These things are built in on every page."],
        list: [
          "Everything works with a keyboard, with a visible focus outline and a skip link",
          "Animation is turned off if your device asks for reduced motion",
          "Text can be enlarged to 200% without losing content",
          "Form errors say what is wrong and are linked to the field",
          "Pages can be read before any script has loaded",
        ],
      },
      { heading: "Known limits", text: ["Small orange labels and white text on orange badges follow the brand colours and have lower contrast than the rest of the site. The same information is always repeated nearby in dark text.", "The site has been checked with automated tools and by keyboard. It has not had a formal audit or been tested by disabled users."] },
      { heading: "Useful settings", text: ["Most browsers let you zoom with Ctrl and plus, or Command and plus on a Mac. Reduced motion is in the accessibility settings of your phone or computer. AbilityNet's My Computer My Way has step by step help."] },
    ],
  },
];
