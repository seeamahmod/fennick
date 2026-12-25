import { BalanceSplit } from "../components/BalanceSplit";
import { DebitCard } from "../components/DebitCard";
import { PageTop, Section } from "../components/Page";
import { Photo } from "../components/Photo";
import { Button, SplitHeader, TextLink } from "../components/ui";
import { Words } from "../components/Words";
import { AppCta } from "../sections/AppCta";

const included = [
  { title: "A sort code and account number", body: "In your business name, so clients see who they are paying and not a personal account." },
  { title: "A debit card, and Apple Pay or Google Pay", body: "Use the phone version straight away. The card follows in the post." },
  { title: "Instant alerts, in and out", body: "A client pays and your phone tells you which invoice it was for." },
  { title: "Standing orders and Direct Debits", body: "Pay the studio rent and yourself on the same day each month." },
  { title: "Cash at the Post Office", body: "For market days. Pay it in at the counter and it is in your balance the same day." },
  { title: "Export for your accountant", body: "Every transaction as a spreadsheet, or read-only access with one invite." },
  { title: "A tax pot that fills itself", body: "Choose a share and it leaves every payment as it lands. Your January bill has its own place to wait." },
  { title: "Invoices with a payment link", body: "Write one on your phone and send it as a link. Free covers five a month, and the paid plans have no limit." },
];

const switching = [
  { when: "Day 1", what: "Open the account and put the new details on your next invoice." },
  { when: "Week 1", what: "Tell your regular clients. We give you a two-line email to copy." },
  { when: "Week 2", what: "Move software, insurance and other business payments across." },
  { when: "Month 2", what: "Check nothing still lands in the old account, then relax." },
];

const fees = [
  ["Bank transfers in", "Free"],
  ["Bank transfers out", "20 free a month on Free, no limit on Pro and Studio"],
  ["Card payments in the UK", "Free"],
  ["Cash paid in at the Post Office", "£1.50, with 3 free on Pro and 10 on Studio"],
  ["Replacement card", "Free, once a year"],
  ["Closing your account", "Free"],
];

export const BusinessAccount = () => (
  <>
    <PageTop className="grid items-center gap-12 lg:grid-cols-[1fr_520px] lg:gap-20">
      <div className="flex flex-col items-start gap-6">
        <Words as="h1" text="A business account that knows it is just you" className="t-h1" />
        <p className="t-lead max-w-[560px] text-muted">
          One account for the money your work brings in. It keeps tax and bills to one side, so the number on the screen is a number you can use.
        </p>
        <Button to="/open-account">Open an account</Button>
      </div>
      <div className="relative mx-auto w-full max-w-[520px] py-6">
        <DebitCard className="rotate-[-7deg]" />
      </div>
    </PageTop>

    <section className="pb-16 lg:pb-30">
      <div className="wrap flex flex-col gap-10 lg:gap-14">
        <SplitHeader eyebrow="Safe to spend" title="Your balance, answered honestly">
          <p className="t-lead max-w-[620px] text-muted lg:w-[380px] lg:shrink-0">Ten thousand in the bank is not ten thousand to spend. Pick a part to see what it is for.</p>
        </SplitHeader>
        <BalanceSplit />
      </div>
    </section>

    <Section tone="white">
      <div className="grid gap-10 lg:grid-cols-[440px_1fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Words text="What comes with every account" className="t-h2" />
          <p className="t-lead mt-5 text-muted">
            On every plan, including the one that costs nothing. See <TextLink to="/pricing">what the paid plans add</TextLink>
          </p>
        </div>
        <dl>
          {included.map((x) => (
            <div key={x.title} className="border-t-2 border-line py-7 last:border-b-2">
              <dt className="t-title">{x.title}</dt>
              <dd className="mt-2 max-w-[560px] text-muted">{x.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>

    <Section className="grid gap-10 lg:grid-cols-2 lg:gap-24">
      <div data-parallax-img="0.94" className="relative min-h-[360px] overflow-hidden rounded-3xl lg:min-h-full">
        <Photo name="graham" alt="Graham, a consultant, on the phone beside a canal" sizes="(min-width: 1024px) 1000px, 760px" className="object-top" />
      </div>
      <div>
        <Words text="Switching, without a gap in your income" className="t-h2" />
        <ol className="mt-10">
          {switching.map((s) => (
            <li key={s.when} className="grid grid-cols-[88px_1fr] gap-4 border-t-2 border-line py-5 md:grid-cols-[120px_1fr]">
              <span className="font-semibold">{s.when}</span>
              <span className="text-muted">{s.what}</span>
            </li>
          ))}
        </ol>
      </div>
    </Section>

    <section className="pb-16 lg:pb-30">
      <div className="wrap">
        <h2 className="t-h3">Fees, all of them</h2>
        <dl data-reveal className="mt-8 rounded-3xl bg-white px-6 py-3 md:px-10">
          {fees.map(([what, cost]) => (
            <div key={what} className="flex flex-col justify-between gap-1 border-line py-5 not-first:border-t-2 md:flex-row md:gap-8">
              <dt className="font-medium">{what}</dt>
              <dd className="text-muted md:text-right">{cost}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
    <AppCta />
  </>
);
