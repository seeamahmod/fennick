import { useState, type CSSProperties } from "react";
import { poundsPence } from "../lib/format";
import { Rolling } from "./Rolling";
import { Chip } from "./ui";

const payments = [
  { from: "Kiln & Co", amount: 1_240 },
  { from: "Thistle Studio", amount: 2_400 },
  { from: "Hart & Vale", amount: 850 },
];

/** A payment lands whole, then cuts in two: the tax share slides down into its pot, the rest stays yours. */
export function SplitFlow() {
  const [index, setIndex] = useState(1);
  const [rate, setRate] = useState(24);
  const { from, amount } = payments[index];
  const tax = Math.round(amount * rate) / 100;

  return (
    <div className="grid gap-10 rounded-3xl bg-coal p-5 text-white md:p-10 lg:grid-cols-[360px_1fr] lg:gap-16">
      <div className="flex flex-col justify-between gap-8">
        <fieldset>
          <legend className="t-small font-medium text-stone">Payment in from</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {payments.map((p, i) => (
              <Chip key={p.from} active={i === index} onClick={() => setIndex(i)} on="dark">
                {p.from}
              </Chip>
            ))}
          </div>
        </fieldset>
        <label className="flex flex-col gap-3">
          <span className="flex items-baseline justify-between">
            <span className="t-small font-medium text-stone">Share for tax</span>
            <Rolling value={`${rate}%`} className="text-[2.5rem]/[2.75rem] font-semibold tracking-[-0.03em]" />
          </span>
          <input
            type="range"
            className="range"
            min={5}
            max={45}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            aria-valuetext={`${rate}%`}
            style={{ "--fill": `calc(14px + (100% - 28px) * ${(rate - 5) / 40})`, "--track": "var(--color-coal-line)" } as CSSProperties}
          />
        </label>
      </div>

      <div key={index} className="flex min-h-[260px] flex-col justify-center gap-3">
        <p className="t-small flex justify-between font-medium text-stone">
          {from} paid you <span className="text-white">{poundsPence(amount)}</span>
        </p>
        <div className="flex h-44 md:h-52">
          <Part share={100 - rate} motion="split-yours" className="bg-white text-ink" label="Yours to use" value={poundsPence(amount - tax)} />
          <Part share={rate} motion="split-tax" className="bg-orange text-ink" label="Tax pot" value={poundsPence(tax)} />
        </div>
      </div>
    </div>
  );
}

/* The label sits under a narrow share instead of being squeezed inside it. */
function Part({ share, motion, className, label, value }: { share: number; motion: string; className: string; label: string; value: string }) {
  return (
    <div style={{ width: `${share}%` }} className="min-w-0 transition-[width] duration-500 ease-out-soft">
      <div className={`h-20 rounded-2xl md:h-28 ${motion} ${className}`} />
      <p className={`mt-3 flex flex-col whitespace-nowrap ${motion === "split-tax" ? "items-end text-right" : ""}`}>
        <span className="t-small text-stone">{label}</span>
        <Rolling value={value} className="text-xl/7 font-semibold tracking-[-0.02em] text-white md:text-[1.75rem]/8" />
      </p>
    </div>
  );
}
