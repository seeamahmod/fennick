import { useState, type FormEvent } from "react";
import { Field, fieldBox, TextField } from "../components/Field";
import { PageTop } from "../components/Page";
import { Button, CheckDot, Chip, TextLink } from "../components/ui";
import { Words } from "../components/Words";
import { isEmail } from "../lib/validate";

const topics = [
  { label: "The app", hint: "Most app questions are already answered.", to: "/help", link: "Search the help centre" },
  { label: "Tax and VAT", hint: "We cannot give personal tax advice, but the rules are written up.", to: "/guides", link: "Read the guides" },
  { label: "A complaint", hint: "There is a set process, with time limits.", to: "/complaints", link: "How complaints work" },
  { label: "This website", hint: "Curious how it was made?", to: "/press", link: "Facts about the project" },
];

export function Contact() {
  const [topic, setTopic] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(false);

  const errors = {
    name: name.trim() ? "" : "Enter your first name.",
    email: isEmail(email) ? "" : "Enter an email address, like name@example.com.",
    message: message.trim().length >= 10 ? "" : "Write at least 10 characters so we know what you need.",
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!Object.values(errors).some(Boolean)) setDone(true);
  };

  const again = () => {
    setMessage("");
    setTried(false);
    setDone(false);
  };

  return (
    <PageTop className="grid gap-12 lg:grid-cols-[1fr_600px] lg:gap-24">
      <div>
        <Words as="h1" text="Contact Fennick" className="t-h1" />
        <p className="t-lead mt-6 max-w-[480px] text-muted">Pick a topic and we will point you to the quickest answer. If that does not cover it, fill in the form.</p>
        <div role="group" aria-label="Topic" className="mt-8 flex flex-wrap gap-2">
          {topics.map((t, i) => (
            <Chip key={t.label} active={i === topic} onClick={() => setTopic(i)} on="sand">
              {t.label}
            </Chip>
          ))}
        </div>
        <div className="mt-6 flex max-w-[480px] flex-col items-start gap-3 rounded-3xl bg-peach p-6" aria-live="polite">
          <p>{topics[topic].hint}</p>
          <TextLink to={topics[topic].to}>{topics[topic].link}</TextLink>
        </div>
      </div>

      <div className="rounded-3xl bg-white p-6 md:p-10">
        {done ? (
          <div role="status" className="flex min-h-[400px] flex-col items-start justify-center gap-5">
            <CheckDot />
            <h2 className="t-h3">Looks good, {name.trim()}</h2>
            <p className="t-lead text-muted">Demo form: nothing was sent, and what you typed was not stored. In a real product, a person would reply in the app.</p>
            <Button onClick={again} tone="sand">
              Write another
            </Button>
          </div>
        ) : (
          <form noValidate onSubmit={submit} className="flex flex-col gap-5">
            <h2 className="t-title">About {topics[topic].label.toLowerCase()}</h2>
            <TextField label="First name" autoComplete="given-name" value={name} onChange={setName} error={tried ? errors.name : ""} />
            <TextField label="Email" type="email" autoComplete="email" value={email} onChange={setEmail} error={tried ? errors.email : ""} />
            <Field label="Message" error={tried ? errors.message : ""} hint="Please leave out bank details and passwords.">
              {(a11y) => <textarea {...a11y} rows={5} maxLength={1000} value={message} onChange={(e) => setMessage(e.target.value)} className={`resize-y py-3 ${fieldBox(tried && Boolean(errors.message))}`} />}
            </Field>
            <Button type="submit" className="self-start">
              Check my message
            </Button>
            <p className="t-small text-muted">This is a demo form on a concept website. It does not send anything.</p>
          </form>
        )}
      </div>
    </PageTop>
  );
}
