import { useState } from "react";
import { MinusIcon, PlusIcon } from "../components/icons";
import { PageTop, Section } from "../components/Page";
import { CheckList, Chip, TextLink } from "../components/ui";
import { Words } from "../components/Words";
import { hiring, roles, teams } from "../data/careers";

export function Careers() {
  const [team, setTeam] = useState<(typeof teams)[number] | "All">("All");
  const [open, setOpen] = useState<string | null>(null);
  const shown = roles.filter((r) => team === "All" || r.team === team);

  return (
    <>
      <PageTop className="grid gap-8 lg:grid-cols-[1fr_400px] lg:items-end lg:gap-20">
        <Words as="h1" text="Careers for people who like small problems solved well" className="t-h1" />
        <p className="t-lead text-muted">
          These are sample roles for a concept company, written to show how the page would work. <strong className="font-semibold text-ink">We are not hiring and cannot take applications.</strong>
        </p>
      </PageTop>

      <section className="pb-16 lg:pb-30">
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="t-title">Sample roles</h2>
            <div role="group" aria-label="Filter by team" className="flex flex-wrap gap-2">
              {(["All", ...teams] as const).map((t) => (
                <Chip key={t} active={t === team} onClick={() => setTeam(t)} on="sand">
                  {t}
                </Chip>
              ))}
            </div>
          </div>
          <ul className="mt-8 border-b-2 border-line">
            {shown.map((r) => {
              const isOpen = open === r.title;
              return (
                <li key={r.title} className="border-t-2 border-line">
                  <h3>
                    <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : r.title)} className="grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-6 text-left md:grid-cols-[1fr_280px_auto]">
                      <span className="t-title">{r.title}</span>
                      <span className="text-muted max-md:row-start-2">{r.place}</span>
                      <span className="grid size-11 place-items-center rounded-full bg-white">{isOpen ? <MinusIcon /> : <PlusIcon />}</span>
                    </button>
                  </h3>
                  <div className="fold" data-open={isOpen}>
                    <div>
                      <div className="grid gap-6 pb-8 md:grid-cols-2">
                        <p className="t-lead max-w-[480px] text-muted">{r.about}</p>
                        <div>
                          <p className="font-semibold">Your first three months</p>
                          <CheckList items={r.first} className="mt-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Section tone="peach">
        <Words text="How hiring would work" className="t-h2" />
        <ol data-stagger className="mt-12 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {hiring.map((h) => (
            <li key={h.step} className="border-t-4 border-ink pt-5">
              <h3 className="t-card">{h.step}</h3>
              <p className="mt-2 max-w-[280px]">{h.detail}</p>
            </li>
          ))}
        </ol>
        <TextLink to="/about" className="mt-12">
          What Fennick stands for
        </TextLink>
      </Section>
    </>
  );
}
