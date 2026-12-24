import { PlanTable } from "../components/PlanTable";
import { SplitHeader } from "../components/ui";

export function Pricing() {
  return (
    <section data-section="06" className="section-tight">
      <div className="wrap flex flex-col gap-10 lg:gap-14">
        <SplitHeader no="04" eyebrow="Pricing" title="Simple pricing for UK sole traders">
          <p className="t-lead max-w-[620px] text-muted lg:w-[380px] lg:shrink-0">
            Every plan includes a UK sort code and account number, Apple Pay and Google Pay, and in-app support 7 days a week. Cancel any time.
          </p>
        </SplitHeader>
        <PlanTable />
      </div>
    </section>
  );
}
