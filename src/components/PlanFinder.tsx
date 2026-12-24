import { useState } from "react";
import { plans, yearlyPrice } from "../data/plans";
import { pounds } from "../lib/format";
import { MinusIcon, PlusIcon } from "./icons";
import { Rolling } from "./Rolling";
import { Button } from "./ui";

/** Pure rule: the cheapest plan that covers what you typed. */
function suggestPlan(invoices: number, transfers: number, cards: number, needsExport: boolean) {
  if (cards > 0) return { id: "studio" as const, why: `Team cards come with Studio, up to 4 of them.` };
  if (invoices > 5) return { id: "pro" as const, why: `Free covers 5 invoices a month and you send ${invoices}.` };
  if (transfers > 20) return { id: "pro" as const, why: `Free covers 20 transfers a month and you make ${transfers}.` };
  if (needsExport) return { id: "pro" as const, why: "The Self Assessment export starts on Pro." };
  return { id: "free" as const, why: "Everything you need fits inside the Free plan." };
}

export function PlanFinder() {
  const [invoices, setInvoices] = useState(8);
  const [transfers, setTransfers] = useState(15);
  const [cards, setCards] = useState(0);
  const [needsExport, setNeedsExport] = useState(true);
  const pick = suggestPlan(invoices, transfers, cards, needsExport);
  const plan = plans.find((p) => p.id === pick.id)!;

  return (
    <div className="grid gap-4 rounded-3xl bg-white p-3 md:p-4 lg:grid-cols-[1fr_440px]">
      <div className="flex flex-col p-4 md:p-8">
        <Stepper label="Invoices you send a month" value={invoices} onChange={setInvoices} max={60} />
        <Stepper label="Transfers you make a month" value={transfers} onChange={setTransfers} max={90} step={5} />
        <Stepper label="Cards for your team" value={cards} onChange={setCards} max={4} />
        <label className="flex min-h-20 cursor-pointer items-center justify-between gap-4 border-t-2 border-line">
          <span className="font-medium">Self Assessment export</span>
          <input type="checkbox" role="switch" checked={needsExport} onChange={(e) => setNeedsExport(e.target.checked)} className="peer sr-only" />
          <span
            aria-hidden="true"
            className="relative h-8 w-14 shrink-0 rounded-full bg-line outline-offset-3 transition-colors duration-300 peer-checked:bg-orange peer-focus-visible:outline-2 peer-focus-visible:outline-orange after:absolute after:top-1 after:left-1 after:size-6 after:rounded-full after:bg-white after:transition-transform after:duration-300 after:ease-settle peer-checked:after:translate-x-6"
          />
        </label>
      </div>
      <div className="flex flex-col justify-between gap-8 rounded-2xl bg-peach p-6 md:p-10" aria-live="polite">
        <p className="font-medium text-muted">Your best fit</p>
        <div className="flex flex-col gap-3">
          <p className="t-h2">{plan.name}</p>
          <p className="flex items-baseline gap-1.5">
            <Rolling value={`£${plan.monthly}`} className="text-5xl/13 font-semibold tracking-[-0.03em]" />
            <span className="text-muted">/ month</span>
          </p>
          <p>{pick.why}</p>
          {plan.monthly > 0 && <p className="text-muted">Or {pounds(yearlyPrice(plan))} for the year.</p>}
        </div>
        <Button to="/open-account" className="self-start">
          {plan.cta}
        </Button>
      </div>
    </div>
  );
}

function Stepper({ label, value, onChange, max, step = 1 }: { label: string; value: number; onChange: (n: number) => void; max: number; step?: number }) {
  const button = "grid size-11 place-items-center rounded-full bg-sand transition-colors duration-300 hover:bg-line disabled:opacity-40";
  return (
    <div role="group" aria-label={label} className="flex min-h-20 items-center justify-between gap-4 border-line not-first:border-t-2">
      <span className="font-medium">{label}</span>
      <span className="flex shrink-0 items-center gap-2">
        <button type="button" aria-label={`Fewer: ${label}`} disabled={value <= 0} onClick={() => onChange(Math.max(0, value - step))} className={button}>
          <MinusIcon />
        </button>
        <output className="w-10 text-center text-xl font-semibold">
          <Rolling value={String(value)} />
        </output>
        <button type="button" aria-label={`More: ${label}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + step))} className={button}>
          <PlusIcon />
        </button>
      </span>
    </div>
  );
}
