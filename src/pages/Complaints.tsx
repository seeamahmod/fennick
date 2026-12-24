import { PageTop } from "../components/Page";
import { TextLink } from "../components/ui";
import { Words } from "../components/Words";

const steps = [
  { when: "Day 0", title: "Tell the firm", body: "In the app, by email, by phone or in writing. Say what happened, when, and what would put it right." },
  { when: "Straight away", title: "Get it acknowledged", body: "You should get a reference and the name of the person dealing with it." },
  { when: "Within 15 days", title: "Payments, fraud and e-money", body: "The time limit for a final answer about transfers, Direct Debits, scams and online wallets." },
  { when: "Within 8 weeks", title: "Everything else", body: "The limit for other complaints about a financial firm." },
  { when: "Up to 6 months later", title: "Take it to the Ombudsman", body: "If you disagree with the final response, or none arrives in time, the Financial Ombudsman Service can look at it for free." },
];

export const Complaints = () => (
  <PageTop className="grid gap-12 lg:grid-cols-[480px_1fr] lg:gap-24">
    <div className="lg:sticky lg:top-28 lg:self-start">
      <Words as="h1" text="How to make a complaint" className="t-h1" />
      <p className="t-lead mt-6 text-muted">
        Fennick is a concept website with no customers, so there is nothing here to complain about formally. This page explains the process that real UK firms follow, in case you need it.
      </p>
      <TextLink to="https://www.financial-ombudsman.org.uk/consumers/how-to-complain" className="mt-6">
        Financial Ombudsman Service
      </TextLink>
    </div>
    <ol>
      {steps.map((s) => (
        <li key={s.title} className="grid gap-2 border-t-2 border-line py-8 last:border-b-2 md:grid-cols-[180px_1fr] md:gap-8">
          <p className="font-semibold text-ember">{s.when}</p>
          <div>
            <h2 className="t-title">{s.title}</h2>
            <p className="mt-2 max-w-[520px] text-muted">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  </PageTop>
);
