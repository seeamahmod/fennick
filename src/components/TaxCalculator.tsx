import { regions, TAX_YEAR, type Region } from "../data/tax-rates";
import { pounds } from "../lib/format";
import type { TaxResult } from "../lib/tax";
import { InfoIcon } from "./icons";
import { ProfitSlider } from "./ProfitSlider";
import { Rolling } from "./Rolling";
import { Button, Chip } from "./ui";

type Props = {
  profit: number;
  region: Region;
  result: TaxResult;
  onProfit: (profit: number) => void;
  onRegion: (region: Region) => void;
};

/** Slider and region on the left, the estimate on the right. The digits roll to each new figure. */
export function TaxCalculator({ profit, region, result, onProfit, onRegion }: Props) {
  return (
    <div className="grid gap-4 rounded-3xl bg-white p-3 md:p-4 lg:grid-cols-[1fr_520px]">
      <div className="flex flex-col justify-between gap-10 p-4 pt-6 md:p-10">
        <div className="flex flex-col gap-2">
          <p className="font-medium text-muted">Your expected yearly profit</p>
          <Rolling value={pounds(profit)} className="text-[clamp(3rem,2.2rem+3.4vw,4.5rem)] leading-[1.0556] font-semibold tracking-[-0.04em]" />
        </div>
        <ProfitSlider value={profit} onChange={onProfit} />
        <fieldset>
          <legend className="t-small font-medium text-muted">Where you pay tax</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {regions.map((r) => (
              <Chip key={r.id} active={r.id === region} onClick={() => onRegion(r.id)}>
                {r.label}
              </Chip>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="flex flex-col gap-6 rounded-2xl bg-ink p-6 text-white md:p-10">
        <h3 className="font-medium text-stone">Estimated tax for {TAX_YEAR}</h3>
        <dl className="t-lead flex flex-col gap-6">
          <Row label="Income tax" value={result.incomeTax} />
          <Row label="Class 4 National Insurance" value={result.nationalInsurance} />
          <div className="h-0.5 bg-coal-line" />
          <Row label="Total for the year" value={result.total} strong />
        </dl>
        <p className="flex items-center justify-between gap-4 rounded-2xl bg-orange px-6 py-5 text-ink">
          <span className="font-medium">Set aside each month</span>
          <Rolling value={pounds(result.monthly)} className="text-[2.5rem]/[2.75rem] font-semibold tracking-[-0.03em]" />
        </p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button to="/tax-pot" tone="white">
            Start your tax pot
          </Button>
          <p className="t-small flex items-center gap-1.5 text-stone">
            <InfoIcon size={16} />
            Estimate, not tax advice
          </p>
        </div>
      </div>
    </div>
  );
}

const Row = ({ label, value, strong = false }: { label: string; value: number; strong?: boolean }) => (
  <div className="flex items-center justify-between gap-4">
    <dt className={strong ? "font-medium" : ""}>{label}</dt>
    <dd className="font-semibold">
      <Rolling value={pounds(value)} />
    </dd>
  </div>
);
