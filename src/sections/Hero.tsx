import { useState } from "react";
import { CheckIcon } from "../components/icons";
import { Photo } from "../components/Photo";
import { Button, Stars } from "../components/ui";
import { Words } from "../components/Words";
import { heroPanels } from "../data/home";

export function Hero() {
  return (
    <section data-section="01" className="pt-[92px] pb-16 lg:pt-[124px] lg:pb-24">
      <div className="wrap flex flex-col gap-8 lg:gap-12">
        <PhotoAccordion />
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end lg:gap-12">
          <div className="flex max-w-[780px] flex-col items-start gap-5 lg:gap-6">
            <p className="t-small flex items-center gap-2 rounded-[20px] bg-white px-3.5 py-2 font-medium">
              <span className="size-2 rounded-full bg-orange" />
              New: Self Assessment export for 2026/27
            </p>
            <Words as="h1" text={"Business banking\nfor UK freelancers\n& sole traders"} className="t-display" />
          </div>
          <div className="flex max-w-[520px] flex-col items-start gap-6 lg:w-[360px] lg:shrink-0 lg:gap-7">
            <p className="t-lead text-muted">
              Send invoices, set tax aside automatically and see what is really yours to spend. Open a free Fennick account from your phone in about 8 minutes.
            </p>
            <Button to="/open-account">Open a free account</Button>
            <p className="t-small flex flex-wrap items-center gap-2.5 text-muted">
              <Stars />
              4.8 on the App Store · 38,000 reviews
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Four photos in one strip. The active one opens wide and shows what Fennick just did for that person. */
function PhotoAccordion() {
  const [active, setActive] = useState(0);
  return (
    <div className="accordion">
      {heroPanels.map((p, i) => {
        const open = i === active;
        return (
          <button
            key={p.photo}
            type="button"
            aria-expanded={open}
            onClick={() => setActive(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            onFocus={() => setActive(i)}
            className="relative overflow-hidden rounded-3xl text-left"
          >
            <Photo name={p.photo} alt={p.alt} priority={i === 0} sizes="(min-width: 768px) 672px, 100vw" className={p.photo === "isla" ? "object-[50%_19%]" : "object-[50%_10%]"} />
            <span className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b from-ink/0 to-ink/56" />
            <span
              className={`absolute right-4 bottom-12 flex items-center gap-3.5 rounded-[18px] bg-white p-4 whitespace-nowrap shadow-float transition-[opacity,transform] lg:top-6 lg:right-6 lg:bottom-auto ${open ? "delay-300 duration-700 ease-settle" : "pointer-events-none -translate-y-4 opacity-0 duration-200"}`}
              aria-hidden={!open}
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-orange text-white">
                <CheckIcon />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="t-small flex justify-between gap-6 text-muted">
                  <span className="font-medium">{p.note.title}</span>
                  <span>{p.note.when}</span>
                </span>
                <span className="font-semibold">{p.note.body}</span>
              </span>
            </span>
            <span className="t-small absolute inset-x-3 bottom-3 flex sm:inset-x-5 sm:bottom-4 gap-2 font-medium text-white md:inset-x-6 md:bottom-6">
              <span className="mt-1.5 size-2 shrink-0 rounded-full bg-orange" />
              <span className={`md:max-desk:hidden ${open ? "" : "max-md:sr-only"}`}>{p.label}</span>
              <span className={`hidden md:max-desk:block ${open ? "" : "max-md:block"}`} aria-hidden="true">
                {p.label.split(" ")[0]}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
