import { Link } from "react-router-dom";
import { PageTop, Section } from "../components/Page";
import { Photo } from "../components/Photo";
import { SplitFlow } from "../components/SplitFlow";
import { Button, SplitHeader } from "../components/ui";
import { Words } from "../components/Words";
import { TAX_YEAR } from "../data/tax-rates";
import { percent, pounds } from "../lib/format";
import { estimateTax } from "../lib/tax";
import { AppCta } from "../sections/AppCta";

const steps = [
  { title: "Choose a share", body: "Type your own percentage, or let Fennick suggest one from what you have earned and spent this year." },
  { title: "Get paid as normal", body: "Each payment splits the moment it lands. You only ever see your part arrive." },
  { title: "Watch it keep pace", body: "If you have a big month, the estimate goes up and Fennick asks whether the share should too." },
  { title: "Pay HMRC in January", body: "The amount, the reference and the date are filled in. Check them and press pay." },
];

const examples = [20_000, 30_000, 48_000, 60_000, 90_000].map((profit) => ({ profit, ...estimateTax(profit, "ruk") }));

export const TaxPot = () => (
  <>
    <PageTop tone="ink">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end lg:gap-16">
        <Words as="h1" text="The tax pot fills itself, a payment at a time" className="t-h1 max-w-[800px]" />
        <div className="flex flex-col items-start gap-7 lg:w-[400px] lg:shrink-0">
          <p className="t-lead text-stone">Part of everything you earn belongs to HMRC. Fennick moves it aside before you have the chance to count it.</p>
          <Button to="/open-account" tone="white">
            Start your tax pot
          </Button>
        </div>
      </div>
      <div className="mt-12 lg:mt-16">
        <h2 className="t-title mb-5">Try it: split a payment</h2>
        <SplitFlow />
      </div>
    </PageTop>

    <Section>
      <Words text="Set once, then forget until January" className="t-h2 max-w-[760px]" />
      <ol data-stagger className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-16 xl:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="flex flex-col gap-3">
            <span aria-hidden="true" className="flex h-24 items-end overflow-hidden rounded-2xl bg-white">
              <span className="w-full bg-orange" style={{ height: `${(i + 1) * 25}%` }} />
            </span>
            <h3 className="t-card mt-3">{s.title}</h3>
            <p className="text-muted">{s.body}</p>
          </li>
        ))}
      </ol>
    </Section>

    <Section tone="white">
      <SplitHeader eyebrow="What to save" title={`What sole traders owe in ${TAX_YEAR}`}>
        <p className="t-lead max-w-[620px] text-muted lg:w-[400px] lg:shrink-0">
          Income Tax and Class 4 National Insurance in England, Wales and Northern Ireland, if the business is your only income.
        </p>
      </SplitHeader>
      <div className="mt-10 lg:mt-14">
        <table className="w-full text-left">
          <caption className="sr-only">Estimated tax by yearly profit for {TAX_YEAR}</caption>
          <thead className="t-small text-muted">
            <tr>
              <th scope="col" className="pb-3 font-medium">
                Yearly profit
              </th>
              <th scope="col" className="pb-3 text-right font-medium">
                Tax for the year
              </th>
              <th scope="col" className="pb-3 text-right font-medium max-sm:hidden">
                Each month
              </th>
              <th scope="col" className="pb-3 text-right font-medium">
                Share of profit
              </th>
            </tr>
          </thead>
          <tbody>
            {examples.map((e) => (
              <tr key={e.profit} className="border-t-2 border-line text-lg md:text-2xl">
                <th scope="row" className="py-5 font-semibold">
                  {pounds(e.profit)}
                </th>
                <td className="py-5 text-right">{pounds(e.total)}</td>
                <td className="py-5 text-right max-sm:hidden">{pounds(e.monthly)}</td>
                <td className="py-5 text-right font-semibold">{percent(e.effectiveRate, 1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-6 max-w-[720px] text-muted">
          Estimate only, not tax advice. Many people save a few points more than this, because{" "}
          <Link to="/guides/payments-on-account-explained" className="font-semibold text-ink underline underline-offset-4">
            payments on account
          </Link> can bring half of next year's bill forward.
        </p>
      </div>
    </Section>

    <Section className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-24">
      <div data-parallax-img="0.94" className="relative h-[380px] overflow-hidden rounded-3xl lg:h-[560px]">
        <Photo name="kenji" alt="Kenji checking his tax pot from the sofa" sizes="840px" className="object-[40%_50%]" />
      </div>
      <div className="flex flex-col items-start gap-6">
        <Words text="Find your own number" className="t-h2" />
        <p className="t-lead max-w-[520px] text-muted">
          Your rate depends on your profit and on where in the UK you pay tax. The calculator shows the full working, band by band, for {TAX_YEAR}.
        </p>
        <Button to="/tax-calculator">Open the calculator</Button>
      </div>
    </Section>
    <AppCta />
  </>
);
