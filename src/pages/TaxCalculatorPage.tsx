import { PageTop, Section } from "../components/Page";
import { TaxCalculator } from "../components/TaxCalculator";
import { TextLink } from "../components/ui";
import { Words } from "../components/Words";
import { class4, govSources, personalAllowance, regions, TAX_YEAR } from "../data/tax-rates";
import { percent, pounds, poundsPence } from "../lib/format";
import { useTaxEstimate } from "../lib/useTaxEstimate";

const notCounted = ["Wages from a job, rent, dividends or savings interest", "Student loan repayments", "Pension contributions and Gift Aid, which can lower your bill", "Marriage Allowance and Blind Person's Allowance", "Payments on account, which change when you pay and not how much"];

export function TaxCalculatorPage() {
  const estimate = useTaxEstimate();
  const { profit, result, region } = estimate;
  const where = regions.find((r) => r.id === region)!.longLabel;
  const mainNi = Math.max(0, Math.min(profit, class4.upperProfitsLimit) - class4.lowerProfitsLimit);
  const upperNi = Math.max(0, profit - class4.upperProfitsLimit);

  const rows = [
    { name: "Personal allowance", rate: 0, taxed: Math.min(profit, result.allowance), tax: 0 },
    ...result.lines,
    { name: "Class 4, main rate", rate: class4.mainRate, taxed: mainNi, tax: mainNi * class4.mainRate },
    { name: "Class 4, upper rate", rate: class4.upperRate, taxed: upperNi, tax: upperNi * class4.upperRate },
  ];

  return (
    <>
      <PageTop>
        <div className="flex flex-col items-start gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <Words as="h1" text={`Sole trader tax calculator ${TAX_YEAR}`} className="t-h1 max-w-[760px]" />
          <p className="t-lead max-w-[520px] text-muted lg:w-[400px] lg:shrink-0">
            Income Tax and Class 4 National Insurance on your profit, with every step shown. Estimate only, not tax advice.
          </p>
        </div>
        <div className="mt-10 lg:mt-14">
          <TaxCalculator {...estimate} />
        </div>
      </PageTop>

      <Section tone="white">
        <h2 className="t-h3">How we got {pounds(result.total)}</h2>
        <p className="mt-3 text-muted">
          For a profit of {pounds(profit)} in {where}. You keep {pounds(profit - result.total)}, and {percent(result.effectiveRate, 1)} goes in tax.
        </p>
        <table className="mt-8 w-full text-left">
          <caption className="sr-only">Tax by band</caption>
          <thead className="t-small text-muted">
            <tr>
              <th scope="col" className="pb-3 font-medium">
                Band
              </th>
              <th scope="col" className="pb-3 text-right font-medium">
                Rate
              </th>
              <th scope="col" className="pb-3 text-right font-medium max-sm:hidden">
                Profit in this band
              </th>
              <th scope="col" className="pb-3 text-right font-medium">
                Tax
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className={`border-t-2 border-line transition-opacity duration-300 ${r.taxed ? "" : "opacity-55"}`}>
                <th scope="row" className="py-4 pr-3 font-medium">
                  {r.name}
                </th>
                <td className="py-4 text-right">{percent(r.rate)}</td>
                <td className="py-4 text-right max-sm:hidden">{pounds(r.taxed)}</td>
                <td className="py-4 text-right font-semibold">{poundsPence(r.tax)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-ink text-xl font-semibold">
              <th scope="row" className="py-5">
                Total
              </th>
              <td />
              <td className="max-sm:hidden" />
              <td className="py-5 text-right">{poundsPence(result.total)}</td>
            </tr>
          </tfoot>
        </table>
      </Section>

      <Section className="grid gap-12 lg:grid-cols-3 lg:gap-16">
        <div>
          <h2 className="t-title">What the figures assume</h2>
          <p className="mt-4 text-muted">
            Your profit is your only income, and you have the standard {pounds(personalAllowance.amount)} personal allowance. Above {pounds(personalAllowance.taperStart)} it shrinks by £1 for
            every £2, and at £125,140 it is gone. National Insurance is the same everywhere in the UK. Income Tax bands are different in Scotland.
          </p>
        </div>
        <div>
          <h2 className="t-title">What is left out</h2>
          <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-muted marker:text-orange">
            {notCounted.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="t-title">Where the rates come from</h2>
          <ul className="mt-4 flex flex-col gap-3">
            {govSources.map((s) => (
              <li key={s.href}>
                <TextLink to={s.href}>{s.label}</TextLink>
              </li>
            ))}
          </ul>
          <p className="t-small mt-5 text-muted">Checked against GOV.UK on 24 December 2026. HMRC works out your actual bill.</p>
        </div>
      </Section>

      <section className="pb-16 lg:pb-30">
        <div className="wrap">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-peach p-6 md:flex-row md:items-center md:p-10">
            <p className="t-title max-w-[560px]">First bill coming up? It may be half as big again as this figure.</p>
            <TextLink to="/guides/payments-on-account-explained">Payments on account, explained</TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
