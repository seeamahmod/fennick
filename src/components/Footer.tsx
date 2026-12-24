import { Fragment } from "react";
import { Link } from "react-router-dom";
import { conceptLine, footerColumns, legalNav } from "../data/nav";
import { InstagramIcon, LinkedinIcon, YoutubeIcon } from "./icons";
import { Logo } from "./Logo";
import { Wordmark } from "./Wordmark";

const social = [
  { name: "Instagram", Icon: InstagramIcon },
  { name: "LinkedIn", Icon: LinkedinIcon },
  { name: "YouTube", Icon: YoutubeIcon },
];

export function Footer() {
  return (
    <footer data-section="11" className="overflow-hidden bg-white pt-16 lg:pt-24">
      <div className="wrap flex flex-col gap-10 lg:gap-12">
        <div className="flex flex-col justify-between gap-12 lg:flex-row">
          <div className="flex max-w-[360px] flex-col gap-5">
            <div className="-my-1.5">
              <Logo />
            </div>
            <p className="text-muted">The business account for UK freelancers and sole traders. Built in Glasgow and London.</p>
            <ul className="flex gap-2">
              {social.map(({ name, Icon }) => (
                <li key={name}>
                  <Link to="/press#social" aria-label={`Fennick on ${name}`} className="grid size-11 place-items-center rounded-full bg-sand transition-colors duration-300 hover:bg-orange">
                    <Icon size={18} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:w-[624px] lg:gap-x-12">
            {footerColumns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="t-small font-medium tracking-[0.06em] text-muted uppercase">{col.title}</p>
                <ul className="mt-2 flex flex-col lg:mt-3.5 lg:gap-3.5">
                  {col.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className="flex min-h-11 items-center font-medium transition-colors duration-300 hover:text-ember lg:min-h-6">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div data-line className="h-0.5 bg-line" />
        <div className="t-small flex flex-col justify-between gap-6 text-muted lg:flex-row lg:gap-12">
          <div className="max-w-[720px]">
            <p>
              © 2026 Fennick Ltd. Registered in England and Wales, company no. 14820776. Authorised by the Financial Conduct Authority under the Electronic Money
              Regulations 2011 (FRN 941820). Banking services provided by Calder Bank plc.
            </p>
            <p className="mt-3 font-medium text-ink">{conceptLine}</p>
          </div>
          <nav aria-label="Legal" className="-my-3 shrink-0 lg:my-0">
            <ul className="flex flex-wrap items-center">
              {legalNav.map((l, i) => (
                <Fragment key={l.to}>
                  {i > 0 && (
                    <li aria-hidden="true" className="px-2">
                      ·
                    </li>
                  )}
                  <li>
                    <Link to={l.to} className="flex min-h-11 items-center hover:text-ink lg:min-h-5">
                      {l.label}
                    </Link>
                  </li>
                </Fragment>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <Wordmark />
    </footer>
  );
}
