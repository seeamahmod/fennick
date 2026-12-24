import { InvoiceBuilder } from "../components/InvoiceBuilder";
import { PageTop, Section } from "../components/Page";
import { Photo } from "../components/Photo";
import { Button, CheckList, TextLink } from "../components/ui";
import { Words } from "../components/Words";
import { storyBySlug } from "../data/stories";
import { AppCta } from "../sections/AppCta";

const reminders = [
  { day: "Due date", title: "It is due", body: "Your client gets a receipt if they have paid. If not, nothing happens yet." },
  { day: "Day 3", title: "A nudge", body: "“Hi Sam, a quick note that invoice 0147 was due on Friday. The link is below.”" },
  { day: "Day 7", title: "A question", body: "“Could you let me know which day this will be paid? Thank you.”" },
  { day: "Day 14", title: "The firm one", body: "“This invoice is now 14 days late. I would like to settle it this week.”" },
];

const theo = storyBySlug("theo-adeyemi")!;

export const Invoicing = () => (
  <>
    <PageTop className="flex flex-col items-center gap-6 text-center">
      <Words as="h1" text="Invoices that go out fast and come back paid" className="t-h1 max-w-[900px]" />
      <p className="t-lead max-w-[620px] text-muted">
        Write it in under a minute, send it as a link and let Fennick do the awkward part. When the money arrives, it is matched to the right invoice for you.
      </p>
      <Button to="/open-account">Start invoicing free</Button>
    </PageTop>

    <section id="builder" className="pb-16 lg:pb-30">
      <div className="wrap flex flex-col gap-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="t-h3">Try it: write an invoice</h2>
          <TextLink to="/guides/what-a-uk-invoice-must-include">What a UK invoice must include</TextLink>
        </div>
        <InvoiceBuilder />
      </div>
    </section>

    <Section tone="ink">
      <Words text="Polite, then less polite, all without you" className="t-h2 max-w-[760px]" />
      <div data-line className="mt-12 hidden h-0.5 bg-orange lg:block" />
      <ol data-stagger className="grid max-lg:mt-10 max-lg:gap-8 max-lg:border-l-2 max-lg:border-orange max-lg:pl-6 lg:grid-cols-4 lg:gap-6">
        {reminders.map((r) => (
          <li key={r.day} className="relative lg:pt-8">
            <span aria-hidden="true" className="absolute size-4 rounded-full border-4 border-ink bg-orange max-lg:top-1 max-lg:-left-[33px] lg:-top-[9px] lg:left-0" />
            <p className="t-small font-medium text-stone">{r.day}</p>
            <h3 className="t-title mt-2">{r.title}</h3>
            <p className="mt-2 max-w-[280px] text-stone max-lg:max-w-[480px]">{r.body}</p>
          </li>
        ))}
      </ol>
      <p className="t-lead mt-14 max-w-[720px] text-stone">
        The words are yours to change, and you can turn reminders off for a client who does not need them. For the rest, here is{" "}
        <TextLink to="/guides/late-invoice-what-to-do" className="text-white">
          what to do when an invoice stays unpaid
        </TextLink>
      </p>
    </Section>

    <Section className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-24">
      <div className="flex flex-col items-start gap-8">
        <Words text="Paid from a phone, in two taps" className="t-h2" />
        <CheckList
          items={[
            "One link for card, Apple Pay and bank transfer",
            "Deposits and part payments on one invoice",
            "Repeat invoices for retainers, sent on the day you choose",
            "Your logo, your colours and your own numbering",
            "VAT added and shown properly, if you are registered",
          ]}
        />
        <blockquote className="border-l-4 border-orange pl-6">
          <p className="text-[22px]/[30px] font-medium">“{theo.quote}”</p>
          <footer className="mt-3">
            <TextLink to={`/stories/${theo.slug}`}>Read Theo's story</TextLink>
          </footer>
        </blockquote>
      </div>
      <div data-parallax-img="0.94" className="relative h-[420px] overflow-hidden rounded-3xl lg:h-[600px]">
        <Photo name="mairi" alt="Mairi finishing an invoice at a cafe window in Edinburgh" sizes="900px" className="object-[35%_50%]" />
      </div>
    </Section>
    <AppCta />
  </>
);
