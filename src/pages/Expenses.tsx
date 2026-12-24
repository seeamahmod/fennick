import { ClaimCalculator, ReceiptDemo } from "../components/ExpenseTools";
import { PageTop, Section } from "../components/Page";
import { Photo } from "../components/Photo";
import { Button, SplitHeader, TextLink } from "../components/ui";
import { Words } from "../components/Words";
import { AppCta } from "../sections/AppCta";

const categories = [
  ["Stock & materials", "Timber, clay, flowers, fabric"],
  ["Travel", "Trains, parking, business miles"],
  ["Office costs", "Phone, software, stationery"],
  ["Premises", "Studio rent, heating, light"],
  ["Marketing", "Website, adverts, print"],
  ["Financial costs", "Insurance, bank charges"],
];

export const Expenses = () => (
  <>
    <PageTop tone="peach" className="grid items-end gap-10 lg:grid-cols-[1fr_600px] lg:gap-16">
      <div className="flex flex-col items-start gap-6 lg:pb-10">
        <Words as="h1" text="Expenses done before you leave the shop" className="t-h1" />
        <p className="t-lead max-w-[520px] text-muted">Take a photo. Fennick reads the receipt, finds the card payment it belongs to and files it where HMRC expects it.</p>
        <Button to="/open-account">Try it on Pro</Button>
      </div>
      <div data-parallax-img="0.94" className="relative h-[340px] overflow-hidden rounded-3xl md:h-[460px]">
        <Photo name="ruth" alt="Ruth photographing a receipt at the counter of her flower shop" sizes="700px" priority />
      </div>
    </PageTop>

    <Section>
      <SplitHeader eyebrow="Receipt matching" title="Snap, match, filed">
        <p className="t-lead max-w-[620px] text-muted lg:w-[380px] lg:shrink-0">Three sample receipts from a florist's week. Choose one to see where it ends up.</p>
      </SplitHeader>
      <div className="mt-10 lg:mt-14">
        <ReceiptDemo />
      </div>
    </Section>

    <section id="claims" className="pb-16 lg:pb-30">
      <div className="wrap">
        <SplitHeader eyebrow="Flat rates" title="Claims with no receipt at all">
          <p className="t-lead max-w-[620px] text-muted lg:w-[380px] lg:shrink-0">
            HMRC lets you use flat rates for driving and working from home. Log the miles or hours and Fennick does the sums.
          </p>
        </SplitHeader>
        <div className="mt-10 lg:mt-14">
          <ClaimCalculator />
        </div>
      </div>
    </section>

    <Section tone="white" className="grid gap-10 lg:grid-cols-[440px_1fr] lg:gap-24">
      <div className="flex flex-col items-start gap-5">
        <Words text="Filed the way HMRC reads it" className="t-h2" />
        <p className="t-lead text-muted">The categories follow the Self Assessment return, so in January there is nothing left to sort.</p>
        <TextLink to="/guides/allowable-expenses-sole-traders">What a sole trader can claim</TextLink>
      </div>
      <dl className="grid gap-x-10 sm:grid-cols-2">
        {categories.map(([name, eg]) => (
          <div key={name} className="border-t-2 border-line py-6">
            <dt className="t-card">{name}</dt>
            <dd className="mt-1 text-muted">{eg}</dd>
          </div>
        ))}
      </dl>
    </Section>
    <div className="h-16 lg:h-30" />
    <AppCta />
  </>
);
