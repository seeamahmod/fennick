import { useState, type FormEvent } from "react";
import { ConceptNotice } from "../components/ConceptNotice";
import { TextField } from "../components/Field";
import { PageTop, Section } from "../components/Page";
import { StoreBadges } from "../components/StoreBadges";
import { Button, CheckDot, TextLink } from "../components/ui";
import { Words } from "../components/Words";
import { isEmail } from "../lib/validate";

const steps = [
  { time: "1 min", title: "Get the app", body: "Everything happens on your phone, because that is where your camera is." },
  { time: "3 min", title: "Show who you are", body: "A photo of your passport or driving licence, then a short selfie video." },
  { time: "2 min", title: "Describe your business", body: "What you do, roughly what you earn and whether you trade under another name." },
  { time: "1 min", title: "Pick a plan and a tax rate", body: "Start on Free if you are not sure. Both can be changed later." },
  { time: "1 min", title: "Use your account number", body: "It is ready at the end. Your card would arrive by post within a week." },
];

export const OpenAccount = () => (
  <>
    <PageTop>
      <div className="flex flex-col items-start gap-6">
        <ConceptNotice>This page shows the steps a finished product would have. You cannot open an account here, and we will never ask for ID or bank details.</ConceptNotice>
        <Words as="h1" text="Open a business account in about 8 minutes" className="t-h1 max-w-[900px]" />
      </div>
      <ol className="mt-12 lg:mt-16">
        {steps.map((s, i) => (
          <li key={s.title} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-2 border-t-2 border-line py-7 last:border-b-2 md:grid-cols-[80px_400px_1fr_auto]">
            <span aria-hidden="true" className="t-title text-ember max-md:hidden">
              {i + 1}
            </span>
            <h2 className="t-title max-md:col-start-1 max-md:row-start-1">{s.title}</h2>
            <p className="text-muted max-md:col-span-2 max-md:row-start-2">{s.body}</p>
            <p className="font-medium max-md:col-start-2 max-md:row-start-1">{s.time}</p>
          </li>
        ))}
      </ol>
    </PageTop>
    <Section tone="peach" className="grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
      <div className="flex flex-col items-start gap-6">
        <h2 className="t-h2">It starts in the app</h2>
        <p className="t-lead max-w-[480px]">These buttons lead to a page about the app design. There is nothing to install.</p>
        <StoreBadges />
        <TextLink to="/help">Questions about opening an account</TextLink>
      </div>
      <InterestForm />
    </Section>
  </>
);

function InterestForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);
  const errors = { name: name.trim() ? "" : "Enter your first name.", email: isEmail(email) ? "" : "Enter an email address, like name@example.com." };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!errors.name && !errors.email) setDone(true);
  };

  return (
    <div className="rounded-3xl bg-white p-6 md:p-10">
      {done ? (
        <div role="status" className="flex flex-col items-start gap-4">
          <CheckDot />
          <h2 className="t-title">That is all it would take, {name.trim()}</h2>
          <p className="text-muted">Demo form: nothing was sent, and your details were not stored.</p>
          <Button to="/tax-calculator" tone="sand">
            Work out your tax instead
          </Button>
        </div>
      ) : (
        <form noValidate onSubmit={submit} className="flex flex-col gap-5">
          <h2 className="t-title">Rather start on this screen?</h2>
          <TextField label="First name" autoComplete="given-name" value={name} onChange={setName} error={tried ? errors.name : ""} />
          <TextField label="Email" type="email" autoComplete="email" value={email} onChange={setEmail} error={tried ? errors.email : ""} hint="Demo form. It does not send or save anything." />
          <Button type="submit" className="self-start">
            Try the first step
          </Button>
        </form>
      )}
    </div>
  );
}
