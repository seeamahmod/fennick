import { ConceptNotice } from "../components/ConceptNotice";
import { FreezeDemo } from "../components/FreezeDemo";
import { PageTop, Section } from "../components/Page";
import { TextLink } from "../components/ui";
import { Words } from "../components/Words";

const moments = [
  { when: "When you log in", what: "Your face, your fingerprint or a passcode, on a phone the app already knows. A new phone needs a fresh ID check." },
  { when: "When you pay online", what: "A 3D Secure prompt in the app shows the shop and the amount. No tap, no payment." },
  { when: "When you pay someone new", what: "The name is checked against the account number before the money goes, so a mistyped digit gets caught." },
  { when: "When something looks odd", what: "The payment is held and you are asked about it in the app, with time to think." },
];

const scamSigns = [
  "Someone says your money is not safe and must be moved today",
  "A supplier's bank details change by email, just before you pay",
  "You are told to keep the call secret, or to lie to your bank",
  "A caller asks for a passcode or a one-time code",
];

export const SecurityPage = () => (
  <>
    <PageTop tone="ink">
      <Words as="h1" text="Security you can see working" className="t-h1 max-w-[900px]" />
      <p className="t-lead mt-6 max-w-[620px] text-stone">Fennick is designed so that nothing leaves your account without you knowing, and stopping a payment takes one tap.</p>
      <div className="mt-10">
        <ConceptNotice tone="dark">The features on this page show how a finished product would work. Do not send money to anyone claiming to be Fennick.</ConceptNotice>
      </div>
    </PageTop>

    <Section>
      <FreezeDemo />
    </Section>

    <section className="pb-16 lg:pb-30">
      <div className="wrap grid gap-10 lg:grid-cols-[440px_1fr] lg:gap-24">
        <Words text="Four moments that get a second look" className="t-h2" />
        <dl>
          {moments.map((m) => (
            <div key={m.when} className="border-t-2 border-line py-7 last:border-b-2">
              <dt className="t-title">{m.when}</dt>
              <dd className="mt-2 max-w-[600px] text-muted">{m.what}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <Section tone="white" className="grid gap-12 lg:grid-cols-2 lg:gap-24">
      <div>
        <h2 className="t-h3">How deposit protection works in the UK</h2>
        <p className="t-lead mt-5 text-muted">
          If a UK bank fails, the Financial Services Compensation Scheme pays back eligible deposits. The limit is £120,000 for each person at each authorised firm. It was £85,000 until 1 December 2025, which
          is the figure used in Fennick's sample copy.
        </p>
        <p className="t-lead mt-4 text-muted">
          A sole trader's personal and business money at the same bank count together. Money you keep with this website is not protected, because there is nowhere here to keep any.
        </p>
        <div className="mt-6 flex flex-col items-start gap-3">
          <TextLink to="https://www.fscs.org.uk/">Check what is covered at the FSCS</TextLink>
          <TextLink to="https://register.fca.org.uk/">Look up a real firm on the FCA register</TextLink>
        </div>
      </div>
      <div className="rounded-3xl bg-peach p-6 md:p-10">
        <h2 className="t-title">Four signs it is a scam</h2>
        <ul className="mt-5">
          {scamSigns.map((s) => (
            <li key={s} className="border-t-2 border-ink/10 py-3.5 font-medium">
              {s}
            </li>
          ))}
        </ul>
        <p className="mt-4">
          Worried about a payment from your real bank account? Hang up and dial <strong className="font-semibold">159</strong>. It connects you to most UK banks safely.
        </p>
      </div>
    </Section>
  </>
);
