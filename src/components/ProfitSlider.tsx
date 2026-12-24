import type { CSSProperties, KeyboardEvent } from "react";
import { pounds } from "../lib/format";

export const MIN_PROFIT = 10_000;
export const MAX_PROFIT = 150_000;
const STEP = 500;
const SCALE = 1000;
/* Gives lower profits, where most sole traders are, more room on the track. */
const CURVE = 1.326;

const toProfit = (position: number) => Math.round((MIN_PROFIT + (MAX_PROFIT - MIN_PROFIT) * (position / SCALE) ** CURVE) / STEP) * STEP;
const toPosition = (profit: number) => SCALE * ((profit - MIN_PROFIT) / (MAX_PROFIT - MIN_PROFIT)) ** (1 / CURVE);
const clamp = (n: number) => Math.min(MAX_PROFIT, Math.max(MIN_PROFIT, n));

const keySteps: Record<string, number> = { ArrowRight: STEP, ArrowUp: STEP, ArrowLeft: -STEP, ArrowDown: -STEP, PageUp: 5000, PageDown: -5000 };

export function ProfitSlider({ value, onChange }: { value: number; onChange: (profit: number) => void }) {
  const position = toPosition(clamp(value));

  const onKeyDown = (e: KeyboardEvent) => {
    const step = keySteps[e.key];
    if (!step) return;
    e.preventDefault();
    onChange(clamp(value + step));
  };

  return (
    <div className="flex flex-col gap-3.5">
      <input
        type="range"
        className="range"
        aria-label="Expected yearly profit"
        aria-valuetext={pounds(value)}
        min={0}
        max={SCALE}
        value={position}
        step="any"
        onChange={(e) => onChange(toProfit(Number(e.target.value)))}
        onKeyDown={onKeyDown}
        style={{ "--fill": `calc(14px + (100% - 28px) * ${(position / SCALE).toFixed(4)})` } as CSSProperties}
      />
      <div className="t-small flex justify-between text-muted" aria-hidden="true">
        <span>{pounds(MIN_PROFIT)}</span>
        <span>{pounds(MAX_PROFIT)}</span>
      </div>
    </div>
  );
}
