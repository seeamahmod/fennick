import { Accordion } from "../components/Accordion";
import { PageTop, Section } from "../components/Page";
import { PlanFinder } from "../components/PlanFinder";
import { PlanTable } from "../components/PlanTable";
import { SplitHeader } from "../components/ui";
import { Words } from "../components/Words";
import { helpItems } from "../data/help";
import { AppCta } from "../sections/AppCta";

const questions = [
  ...helpItems.filter((h) => h.topic === "Plans"),
  { q: "Is there a trial of Pro?", a: "The first month is free. If you do nothing at the end of it, you go back to the Free plan and keep your account, your invoices and your pots." },
  { q: "Are prices the same if I am VAT registered?", a: "Yes. The price you see is the price you pay." },
];

export const PricingPage = () => (
  <>
    <PageTop className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
      <Words as="h1" text="Pricing that a sole trader can do in their head" className="t-h1 max-w-[860px]" />
      <p className="t-lead text-muted lg:w-[360px] lg:shrink-0">£0, £9 or £18. No set-up fee, no contract and no charge for leaving.</p>
    </PageTop>
    <section className="pb-16 lg:pb-30">
      <div className="wrap">
        <PlanTable />
      </div>
    </section>
    <Section tone="ink">
      <SplitHeader eyebrow="Plan finder" title="Not sure? Count your month" tone="light">
        <p className="t-lead max-w-[620px] text-stone lg:w-[380px] lg:shrink-0">Set the numbers to a normal month. We point you to the cheapest plan that covers it.</p>
      </SplitHeader>
      <div className="mt-10 text-ink lg:mt-14">
        <PlanFinder />
      </div>
    </Section>
    <Section className="grid gap-10 lg:grid-cols-[440px_1fr] lg:gap-16">
      <Words text="Before you choose" className="t-h2" />
      <Accordion items={questions} initial={null} />
    </Section>
    <AppCta />
  </>
);
