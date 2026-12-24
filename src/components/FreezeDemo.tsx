import { useState } from "react";
import { DebitCard } from "./DebitCard";
import { SnowflakeIcon } from "./icons";

/** Freeze and unfreeze the sample card, and see what each state blocks. */
export function FreezeDemo() {
  const [frozen, setFrozen] = useState(false);
  const rules = [
    { what: "Card payments", ok: !frozen },
    { what: "Cash machines", ok: !frozen },
    { what: "Direct Debits and standing orders", ok: true },
    { what: "Money coming in", ok: true },
  ];
  return (
    <div className="grid items-center gap-10 rounded-3xl bg-white p-6 md:p-10 lg:grid-cols-2 lg:gap-20 lg:p-16">
      <div className="mx-auto w-full max-w-[460px]">
        <DebitCard frozen={frozen} />
      </div>
      <div className="flex flex-col items-start gap-6">
        <h2 className="t-h3">Lost it? Freeze first, look later</h2>
        <button
          type="button"
          aria-pressed={frozen}
          onClick={() => setFrozen(!frozen)}
          className={`flex h-13 items-center gap-3 rounded-full px-6 font-semibold transition-colors duration-300 ${frozen ? "bg-peach" : "bg-ink text-white"}`}
        >
          <SnowflakeIcon size={20} />
          {frozen ? "Unfreeze the card" : "Freeze the card"}
        </button>
        <dl className="w-full" aria-live="polite">
          {rules.map((r) => (
            <div key={r.what} className="flex justify-between gap-4 border-t-2 border-line py-3.5">
              <dt>{r.what}</dt>
              <dd className={`font-semibold ${r.ok ? "" : "text-ember"}`}>{r.ok ? "Working" : "Blocked"}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
