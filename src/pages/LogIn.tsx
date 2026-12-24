import { ConceptNotice } from "../components/ConceptNotice";
import { FaceIdIcon } from "../components/icons";
import { PageTop } from "../components/Page";
import { StoreBadges } from "../components/StoreBadges";
import { TextLink } from "../components/ui";
import { Words } from "../components/Words";

const trouble = [
  { q: "New phone?", a: "Install the app on it and confirm your ID again. The old phone is signed out for you." },
  { q: "Forgot your passcode?", a: "Reset it with a selfie check in the app. Nobody from Fennick would ever ask you for it." },
  { q: "Need a desktop?", a: "Your accountant would get a web view that can read but not pay. You stay on your phone." },
];

export const LogIn = () => (
  <PageTop className="grid gap-12 lg:grid-cols-2 lg:gap-24">
    <div className="flex flex-col items-start gap-6">
      <ConceptNotice>There are no accounts, so there is nothing to log in to.</ConceptNotice>
      <Words as="h1" text="Log in happens in the app" className="t-h1" />
      <p className="t-lead max-w-[520px] text-muted">
        Fennick is designed without a website log in. Your face or fingerprint opens the app on your own phone, so there is no password to steal and no web page to copy.
      </p>
      <StoreBadges />
    </div>
    <div className="rounded-3xl bg-white p-6 md:p-10">
      <span className="grid size-16 place-items-center rounded-2xl bg-orange">
        <FaceIdIcon size={32} />
      </span>
      <dl className="mt-6">
        {trouble.map((t) => (
          <div key={t.q} className="border-line py-6 not-first:border-t-2">
            <dt className="t-card">{t.q}</dt>
            <dd className="mt-1 text-muted">{t.a}</dd>
          </div>
        ))}
      </dl>
      <p className="rounded-2xl bg-peach p-5">If a page that looks like this one asks for your password or card number, close it.</p>
      <TextLink to="/security" className="mt-6">
        How security works
      </TextLink>
    </div>
  </PageTop>
);
