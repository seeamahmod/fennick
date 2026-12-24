import { InstagramIcon, LinkedinIcon, YoutubeIcon } from "../components/icons";
import { Logo, LogoMark } from "../components/Logo";
import { PageTop, Section } from "../components/Page";
import { TextLink } from "../components/ui";
import { Words } from "../components/Words";

const facts = [
  ["What it is", "A concept website for a business account aimed at UK freelancers and sole traders"],
  ["What it is not", "A bank, an app, an investment or a company you can join"],
  ["Designed and developed by", "Seeam Ahmod"],
  ["Year", "2026"],
  ["Real", "Tax rates, deadlines and the sources linked in each guide"],
  ["Made up", "The customers, ratings, team and company details"],
];

const colours = [
  { name: "Ink", token: "ink", className: "bg-ink text-white" },
  { name: "Orange", token: "orange", className: "bg-orange" },
  { name: "Peach", token: "peach", className: "bg-peach" },
  { name: "Sand", token: "sand", className: "bg-sand" },
];

const channels = [
  { name: "Instagram", Icon: InstagramIcon },
  { name: "LinkedIn", Icon: LinkedinIcon },
  { name: "YouTube", Icon: YoutubeIcon },
];

export const Press = () => (
  <>
    <PageTop>
      <Words as="h1" text="Press and brand" className="t-h1" />
      <p className="t-lead mt-6 max-w-[640px] text-muted">Writing about the project? Here is what to call it, how it looks and what not to claim.</p>
    </PageTop>
    <section className="pb-16 lg:pb-30">
      <dl className="wrap">
        {facts.map(([k, v]) => (
          <div key={k} className="grid gap-1 border-t-2 border-line py-6 md:grid-cols-[320px_1fr] md:gap-10">
            <dt className="text-muted">{k}</dt>
            <dd className="t-lead font-medium">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
    <Section tone="white">
      <h2 className="t-h3">The look</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6">
        <div className="grid h-60 place-items-center rounded-3xl bg-sand md:h-80">
          <Logo />
        </div>
        <div className="grid h-60 place-items-center rounded-3xl bg-ink md:h-80">
          <LogoMark size={96} light />
        </div>
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-4 md:mt-6 md:grid-cols-4 md:gap-6">
        {colours.map((c) => (
          <li key={c.token} className={`flex h-36 items-end rounded-3xl p-5 font-semibold ${c.className}`}>
            {c.name}
          </li>
        ))}
      </ul>
    </Section>
    <Section id="social" className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-24">
      <div>
        <h2 className="t-h3">On social media</h2>
        <p className="t-lead mt-4 max-w-[520px] text-muted">Fennick has no social accounts. The icons in the footer come from the design and lead here, so nobody ends up following a stranger with the same name.</p>
        <TextLink to="/contact" className="mt-6">
          Contact page
        </TextLink>
      </div>
      <ul>
        {channels.map(({ name, Icon }) => (
          <li key={name} className="flex items-center gap-4 border-t-2 border-line py-5 last:border-b-2">
            <Icon size={22} />
            <span className="font-semibold">{name}</span>
            <span className="ml-auto text-muted">No account</span>
          </li>
        ))}
      </ul>
    </Section>
  </>
);
