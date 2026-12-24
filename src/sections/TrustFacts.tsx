import { Fragment } from "react";
import { trustFacts } from "../data/home";

export function TrustFacts() {
  return (
    <section data-section="02" aria-label="Fennick at a glance">
      <div className="wrap">
        <div data-line className="h-0.5 bg-line" />
        <ul className="grid gap-6 py-9 sm:grid-cols-2 lg:grid-cols-[1fr_2px_1fr_2px_1fr_2px_1fr] lg:items-center lg:gap-x-6 xl:gap-x-8">
          {trustFacts.map(({ Icon, title, body }, i) => (
            <Fragment key={title}>
              {i > 0 && <li aria-hidden="true" className="hidden h-12 bg-line lg:block" />}
              <li className="flex items-center gap-3.5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white">
                  <Icon />
                </span>
                <span className="flex flex-col gap-0.5">
                  <strong className="font-semibold">{title}</strong>
                  <span className="t-small max-w-[193px] text-muted">{body}</span>
                </span>
              </li>
            </Fragment>
          ))}
        </ul>
        <div data-line className="h-0.5 bg-line" />
      </div>
    </section>
  );
}
