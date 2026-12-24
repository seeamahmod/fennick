import { useState } from "react";
import { poundsPence } from "../lib/format";
import { Rolling } from "./Rolling";

const balance = 10_248.8;
const parts = [
  { id: "yours", label: "Safe to spend", amount: 4_186.4, bar: "bg-ink", note: "What is left once tax and bills are covered. Pay yourself from here." },
  { id: "tax", label: "Tax pot", amount: 4_312.4, bar: "bg-orange", note: "Filled by a share of every payment in. It waits here until the January deadline." },
  { id: "bills", label: "Bills pot", amount: 1_750, bar: "bg-stone", note: "Rent, software and insurance due in the next 30 days, ringfenced so they never bounce." },
] as const;

/** One balance, three answers. Picking a part widens its bar and rolls the figure. */
export function BalanceSplit() {
  const [active, setActive] = useState(0);
  const part = parts[active];
  return (
    <div className="rounded-3xl bg-white p-5 md:p-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="font-medium text-muted">{part.label}</p>
          <Rolling value={poundsPence(part.amount)} className="text-[clamp(2.75rem,2rem+3.4vw,4.5rem)] leading-[1.0556] font-semibold tracking-[-0.04em]" />
        </div>
        <p className="max-w-[340px] text-muted" aria-live="polite">
          {part.note}
        </p>
      </div>
      <div className="mt-8 flex h-24 gap-2 md:h-32" role="group" aria-label={`Balance of ${poundsPence(balance)}, split three ways`}>
        {parts.map((p, i) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={i === active}
            aria-label={`${p.label}, ${poundsPence(p.amount)}`}
            onClick={() => setActive(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            style={{ flexGrow: (p.amount / balance) * (i === active ? 1.6 : 1) }}
            className={`min-w-0 basis-0 rounded-2xl transition-[flex-grow,opacity] duration-700 ease-out-soft ${p.bar} ${i === active ? "" : "opacity-85"}`}
          />
        ))}
      </div>
      <ul className="t-small mt-4 flex flex-wrap gap-x-6 gap-y-2 font-medium">
        {parts.map((p) => (
          <li key={p.id} className="flex items-center gap-2">
            <span className={`size-2.5 rounded-full ${p.bar}`} />
            {p.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
