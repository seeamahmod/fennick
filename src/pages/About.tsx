import { PageTop, Section } from "../components/Page";
import { Photo } from "../components/Photo";
import { Button, TextLink } from "../components/ui";
import { Words } from "../components/Words";
import { AppCta } from "../sections/AppCta";

const beliefs = [
  { title: "Say the number", body: "How much tax, by which date, in pounds. If we cannot work it out, we say that too." },
  { title: "One person is a business", body: "No departments, no approval chains, no fields asking for a company secretary." },
  { title: "Quiet is a feature", body: "The best week with Fennick is one where you opened it twice and had nothing to fix." },
  { title: "Free should be useful", body: "The Free plan has a real tax pot in it. The people who need one most are just starting out." },
];

export const About = () => (
  <>
    <PageTop>
      <Words as="h1" text="A bank account shaped like freelance life" className="t-h1 max-w-[980px]" />
      <div className="mt-10 grid gap-4 md:grid-cols-[2fr_1fr] md:gap-6 lg:mt-14">
        <div data-parallax-img="0.94" className="relative h-[320px] overflow-hidden rounded-3xl md:h-[520px]">
          <Photo name="ellie" alt="Ellie packing candles for a customer in her studio" sizes="(min-width: 768px) 880px, 520px" priority />
        </div>
        <div data-parallax-img="0.94" className="relative h-[320px] overflow-hidden rounded-3xl md:h-[520px]">
          <Photo name="callum" alt="Callum planing a board in his furniture workshop" sizes="(min-width: 768px) 440px, 100vw" className="object-[50%_25%]" />
        </div>
      </div>
    </PageTop>

    <section className="pb-16 lg:pb-30">
      <div className="wrap grid gap-8 lg:grid-cols-[440px_1fr] lg:gap-24">
        <h2 className="t-title">Why it exists</h2>
        <div className="flex max-w-[760px] flex-col gap-6">
          <p data-words="scroll" className="text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] leading-[1.25] font-medium tracking-[-0.02em]">
            Business accounts are drawn for companies: directors, payroll, a finance team. Most people who work for themselves have a laptop, a van or a kiln, and Sunday evening to do the paperwork.
          </p>
          <p className="t-lead text-muted">
            Fennick starts from that Sunday evening. What if invoices had already chased themselves, receipts were already filed and the tax was already in a pot? The product is the answer, one screen at a time.
          </p>
        </div>
      </div>
    </section>

    <Section tone="ink">
      <Words text="What we hold ourselves to" className="t-h2" />
      <ul data-stagger className="mt-12 grid gap-x-16 md:grid-cols-2 lg:mt-16">
        {beliefs.map((b) => (
          <li key={b.title} className="border-t-2 border-coal-line py-8">
            <h3 className="t-title">{b.title}</h3>
            <p className="t-lead mt-3 max-w-[480px] text-stone">{b.body}</p>
          </li>
        ))}
      </ul>
    </Section>

    <Section>
      <div className="flex flex-col gap-8 rounded-3xl bg-peach p-6 md:p-14 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="t-h3">The honest part</h2>
          <p className="t-lead mt-4 max-w-[680px]">
            Fennick is a design and build project by Seeam Ahmod. The company, the team, the customers and the numbers on this site are made up. The tax rates, deadlines and guides are real, and were checked
            against GOV.UK.
          </p>
          <TextLink to="/press" className="mt-6">
            Facts about the project
          </TextLink>
        </div>
        <Button to="/guides" className="self-start lg:self-end">Read the guides</Button>
      </div>
    </Section>
    <AppCta />
  </>
);
