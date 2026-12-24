import { TaxCalculator } from "../components/TaxCalculator";
import { CenterHeader } from "../components/ui";
import { regions, TAX_YEAR } from "../data/tax-rates";
import { useTaxEstimate } from "../lib/useTaxEstimate";

export function Calculator() {
  const estimate = useTaxEstimate();
  const region = regions.find((r) => r.id === estimate.region)!;
  return (
    <section data-section="04" className="section-tight">
      <div className="wrap flex flex-col gap-10 lg:gap-14">
        <CenterHeader no="02" eyebrow="Tax calculator" title="How much tax should a UK freelancer set aside?" width="max-w-[820px]">
          Drag to your expected profit and see what to save each month. Based on {TAX_YEAR} rates for {region.longLabel}.
        </CenterHeader>
        <TaxCalculator {...estimate} />
      </div>
    </section>
  );
}
