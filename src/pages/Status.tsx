import { PageTop } from "../components/Page";
import { CheckDot, TextLink } from "../components/ui";
import { Words } from "../components/Words";

const services = [
  { name: "Card payments", note: "Chip, contactless, Apple Pay and Google Pay" },
  { name: "Bank transfers", note: "In and out, including standing orders" },
  { name: "Invoicing", note: "Links, reminders and payment matching" },
  { name: "Tax pot", note: "Automatic splits" },
  { name: "Receipt capture", note: "Photo reading and filing" },
  { name: "App and log in", note: "iPhone and Android" },
];

const levels = [
  { label: "Working", dot: "bg-ink", text: "Everything as it should be." },
  { label: "Slow", dot: "bg-stone", text: "It works, but give it a minute." },
  { label: "Down", dot: "bg-orange", text: "It does not work. An update follows every 30 minutes until it does." },
];

export const Status = () => (
  <PageTop>
    <Words as="h1" text="Service status" className="t-h1" />
    <p className="t-lead mt-6 max-w-[640px] text-muted">
      <strong className="font-semibold text-ink">Sample page.</strong> Fennick runs no live services, so nothing below is being monitored. It shows how the page would look on an ordinary day.
    </p>
    <ul className="mt-12 rounded-3xl bg-white px-6 py-2 md:px-10">
      {services.map((s) => (
        <li key={s.name} className="flex items-center justify-between gap-4 border-line py-5 not-first:border-t-2">
          <div>
            <p className="t-card">{s.name}</p>
            <p className="text-muted">{s.note}</p>
          </div>
          <span className="flex items-center gap-3 font-medium">
            <CheckDot tone="ink" />
            <span className="max-sm:sr-only">Working (sample)</span>
          </span>
        </li>
      ))}
    </ul>
    <h2 className="t-title mt-16">What the words mean</h2>
    <dl className="mt-6 grid gap-6 md:grid-cols-3">
      {levels.map((l) => (
        <div key={l.label} className="border-t-2 border-line pt-5">
          <dt className="flex items-center gap-3 font-semibold">
            <span className={`size-3 rounded-full ${l.dot}`} />
            {l.label}
          </dt>
          <dd className="mt-2 text-muted">{l.text}</dd>
        </div>
      ))}
    </dl>
    <TextLink to="/help" className="mt-12">
      Something else? Try the help centre
    </TextLink>
  </PageTop>
);
