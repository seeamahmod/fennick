import { useState } from "react";
import { simplifiedExpenses as rates, TAX_YEAR } from "../data/tax-rates";
import { pounds, poundsPence } from "../lib/format";
import { TextField } from "./Field";
import { CarIcon, HouseIcon, ReceiptIcon } from "./icons";
import { Rolling } from "./Rolling";
import { CheckDot, Chip } from "./ui";

const receipts = [
  { shop: "New Covent Garden Market", amount: 86.2, date: "4 Dec 2026", items: ["Tulips, 6 bunches", "Eucalyptus", "Tissue wrap"], category: "Stock & materials", match: "Card payment, 4 Dec, 06:12" },
  { shop: "Northern Rail", amount: 23.4, date: "1 Dec 2026", items: ["Leeds to Manchester", "Off-peak return"], category: "Travel", match: "Card payment, 1 Dec, 08:47" },
  { shop: "Paper & Post", amount: 14.75, date: "27 Nov 2026", items: ["A4 envelopes", "Labels", "Stamps"], category: "Office costs", match: "Apple Pay, 27 Nov, 13:05" },
];

/** Three sample receipts. The scan line reads the slip, then the filed result appears beside it. */
export function ReceiptDemo() {
  const [index, setIndex] = useState(0);
  const r = receipts[index];
  return (
    <div className="grid gap-4 rounded-3xl bg-white p-3 md:p-4 lg:grid-cols-[1fr_1fr]">
      <div className="flex flex-col gap-6 p-4 md:p-8">
        <h3 className="t-title">Pick a receipt</h3>
        <div className="flex flex-col gap-3" role="group" aria-label="Sample receipts">
          {receipts.map((x, i) => (
            <button
              key={x.shop}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={`flex min-h-16 items-center gap-4 rounded-2xl px-5 text-left transition-colors duration-300 ${i === index ? "bg-ink text-white" : "bg-sand hover:bg-line"}`}
            >
              <ReceiptIcon className="shrink-0" />
              <span className="grow font-medium">{x.shop}</span>
              <span className="font-semibold">{poundsPence(x.amount)}</span>
            </button>
          ))}
        </div>
        <dl key={index} className="mt-auto flex animate-[filed_.6s_.7s_var(--ease-settle)_backwards] flex-col gap-3 rounded-2xl bg-peach p-5" aria-live="polite">
          <div className="flex items-center gap-3 font-semibold">
            <CheckDot />
            <dt className="whitespace-nowrap">Filed under</dt>
            <dd className="ml-auto text-right">{r.category}</dd>
          </div>
          <div className="t-small flex justify-between gap-4 text-muted">
            <dt className="whitespace-nowrap">Matched to</dt>
            <dd className="text-right">{r.match}</dd>
          </div>
        </dl>
      </div>
      <div className="flex items-center justify-center overflow-hidden rounded-2xl bg-sand p-6 md:p-10">
        <div key={index} className="receipt relative w-full max-w-[300px] bg-white px-6 pt-8 pb-10 shadow-float">
          <p className="text-center font-semibold">{r.shop}</p>
          <p className="t-small text-center text-muted">{r.date}</p>
          <ul className="t-small my-6 flex flex-col gap-2 border-y-2 border-dashed border-line py-4 text-muted">
            {r.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="flex items-baseline justify-between font-semibold">
            Total <span className="t-amount">{poundsPence(r.amount)}</span>
          </p>
          <span aria-hidden="true" className="scan absolute inset-x-0 top-0 h-full" />
        </div>
      </div>
    </div>
  );
}

const homeOptions = [{ perMonth: 0, label: "Under 25 hours" }, ...[...rates.home].reverse()];

/** Mileage and working-from-home flat rates for the current tax year. */
export function ClaimCalculator() {
  const [milesText, setMilesText] = useState("4200");
  const [home, setHome] = useState(2);
  const miles = Number(milesText.replace(/[,\s]/g, ""));
  const valid = milesText.trim() !== "" && Number.isFinite(miles) && miles >= 0 && miles <= 100_000;
  const first = valid ? Math.min(miles, rates.carFirstMiles) : 0;
  const after = valid ? Math.max(0, miles - rates.carFirstMiles) : 0;
  const mileage = first * rates.carFirstRate + after * rates.carAfterRate;
  const homeYear = homeOptions[home].perMonth * 12;

  return (
    <div className="grid overflow-hidden rounded-3xl bg-white lg:grid-cols-3">
      <div className="flex flex-col gap-5 p-6 md:p-10">
        <CarIcon size={26} />
        <h3 className="t-title">Car or van</h3>
        <TextField
          label="Business miles this tax year"
          inputMode="numeric"
          autoComplete="off"
          value={milesText}
          onChange={setMilesText}
          error={valid ? "" : "Enter a number of miles from 0 to 100,000."}
          hint={`${Math.round(rates.carFirstRate * 100)}p for the first ${rates.carFirstMiles.toLocaleString("en-GB")} miles, then ${Math.round(rates.carAfterRate * 100)}p.`}
        />
      </div>
      <div className="flex flex-col gap-5 border-line p-6 max-lg:border-y-2 md:p-10 lg:border-x-2">
        <HouseIcon size={26} />
        <h3 className="t-title">Working from home</h3>
        <fieldset>
          <legend className="t-small font-medium">Hours at home in a month</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {homeOptions.map((o, i) => (
              <Chip key={o.label} active={i === home} onClick={() => setHome(i)}>
                {o.label}
              </Chip>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="flex flex-col justify-between gap-6 bg-ink p-6 text-white md:p-10">
        <p className="font-medium text-stone">You could claim for {TAX_YEAR}</p>
        <Rolling value={pounds(mileage + homeYear)} className="text-[clamp(3rem,2.2rem+3.4vw,4.5rem)] leading-[1.0556] font-semibold tracking-[-0.04em]" />
        <dl className="flex flex-col gap-2">
          <div className="flex justify-between">
            <dt>Mileage</dt>
            <dd className="font-semibold">{pounds(mileage)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Home, 12 months</dt>
            <dd className="font-semibold">{pounds(homeYear)}</dd>
          </div>
        </dl>
        <p className="t-small text-stone">Estimate only, not tax advice. Based on HMRC simplified expenses.</p>
      </div>
    </div>
  );
}
