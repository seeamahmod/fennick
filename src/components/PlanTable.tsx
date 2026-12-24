import { useState } from "react";
import { comparison, plans, yearlyPrice, type PlanId } from "../data/plans";
import { CheckIcon, MinusIcon } from "./icons";
import { Rolling } from "./Rolling";
import { Button } from "./ui";

/** Plan comparison. A real table on wide screens; below that, one plan at a time, picked with tabs. */
export function PlanTable() {
  const [yearly, setYearly] = useState(false);
  const [shown, setShown] = useState<PlanId>("pro");
  const toggle = <BillingToggle yearly={yearly} onChange={setYearly} />;

  return (
    <div data-reveal>
      <table className="hidden w-full table-fixed border-separate border-spacing-0 overflow-hidden rounded-3xl bg-white text-left lg:table">
        <caption className="sr-only">Fennick plans compared</caption>
        <colgroup>
          <col />
          <col className="w-[24%] desk:w-[288px]" />
          <col className="w-[24%] desk:w-[288px]" />
          <col className="w-[24%] desk:w-[288px]" />
        </colgroup>
        <thead>
          <tr className="align-top">
            <td className="h-[284px] p-6 desk:p-8">
              <div className="flex h-full flex-col justify-between gap-6">
                <div className="flex flex-col gap-2">
                  <p className="t-title">Compare plans</p>
                  <p className="max-w-[368px] text-muted">{yearly ? "Yearly prices, 12 months for the price of 10." : "Monthly prices. Save 2 months when you pay yearly."}</p>
                </div>
                {toggle}
              </div>
            </td>
            {plans.map((p) => (
              <th key={p.id} scope="col" className={`p-6 font-normal desk:p-8 ${p.popular ? "bg-peach" : ""}`}>
                <PlanHead id={p.id} yearly={yearly} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.map((row) => (
            <tr key={row.feature}>
              <th scope="row" className="h-[66px] border-t-2 border-line px-6 font-medium desk:px-8">
                {row.feature}
              </th>
              {plans.map((p) => (
                <td key={p.id} className={`border-t-2 border-line px-6 desk:px-8 ${p.popular ? "bg-peach" : ""}`}>
                  <Value value={row.values[p.id]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="rounded-3xl bg-white p-5 md:p-8 lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <p className="t-title">Compare plans</p>
          {toggle}
        </div>
        <div role="group" aria-label="Choose a plan to view" className="mt-5 grid grid-cols-3 gap-1 rounded-full bg-sand p-1">
          {plans.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={shown === p.id}
              onClick={() => setShown(p.id)}
              className={`min-h-11 rounded-full font-semibold transition-colors duration-300 ${shown === p.id ? "bg-orange" : ""}`}
            >
              {p.name}
            </button>
          ))}
        </div>
        <div className="mt-6">
          <PlanHead id={shown} yearly={yearly} />
        </div>
        <dl className="mt-6">
          {comparison.map((row) => (
            <div key={row.feature} className="flex min-h-14 items-center justify-between gap-4 border-t-2 border-line py-3">
              <dt className="font-medium">{row.feature}</dt>
              <dd className="shrink-0 text-right">
                <Value value={row.values[shown]} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function PlanHead({ id, yearly }: { id: PlanId; yearly: boolean }) {
  const plan = plans.find((p) => p.id === id)!;
  return (
    <div className="flex flex-col items-start gap-4">
      <p className="flex w-full flex-wrap items-center justify-between gap-2">
        <span className="t-card">{plan.name}</span>
        {plan.popular && <span className="rounded-xl bg-orange px-2.5 py-0.5 text-xs/5 font-semibold text-white">Popular</span>}
      </p>
      <p className="flex items-baseline gap-1.5">
        <Rolling value={`£${yearly ? yearlyPrice(plan) : plan.monthly}`} className="text-5xl/13 font-semibold tracking-[-0.03em]" />
        <span className="text-muted">/ {yearly ? "year" : "month"}</span>
      </p>
      <p className="t-small max-w-[192px] text-muted lg:min-h-10">{plan.blurb}</p>
      <Button to="/open-account" tone={plan.popular ? "primary" : "sand"}>
        {plan.cta}
      </Button>
    </div>
  );
}

function BillingToggle({ yearly, onChange }: { yearly: boolean; onChange: (yearly: boolean) => void }) {
  return (
    <div role="group" aria-label="Billing period" className="relative flex w-fit rounded-3xl bg-sand p-1">
      {[false, true].map((isYearly) => (
        <button
          key={String(isYearly)}
          type="button"
          aria-pressed={yearly === isYearly}
          onClick={() => onChange(isYearly)}
          className={`t-small min-h-10 rounded-[20px] px-[18px] font-medium transition-colors duration-300 max-md:px-3.5 ${yearly === isYearly ? "bg-ink text-white" : ""}`}
        >
          {isYearly ? "Yearly" : "Monthly"}
        </button>
      ))}
    </div>
  );
}

function Value({ value }: { value: boolean | string }) {
  if (typeof value === "string") return value;
  return value ? (
    <span className="grid size-6 place-items-center rounded-full bg-ink text-white" role="img" aria-label="Included">
      <CheckIcon size={12} strokeWidth={2} />
    </span>
  ) : (
    <span className="grid size-6 place-items-center text-stone" role="img" aria-label="Not included">
      <MinusIcon size={16} />
    </span>
  );
}
