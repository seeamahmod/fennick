import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { GuideMeta, GuideRow } from "../components/GuideCard";
import { CheckIcon, InfoIcon } from "../components/icons";
import { PageTop, Section } from "../components/Page";
import { Photo } from "../components/Photo";
import { Button, TextLink } from "../components/ui";
import { Words } from "../components/Words";
import { factsChecked, guideBySlug, guides, type GuideSection } from "../data/guides";
import { photos } from "../data/photos";
import { NotFound } from "./NotFound";

const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function GuidePage() {
  const guide = guideBySlug(useParams().slug);
  if (!guide) return <NotFound />;
  const portrait = photos[guide.photo].height > photos[guide.photo].width;
  const related = [...guides.filter((g) => g.slug !== guide.slug && g.category === guide.category), ...guides.filter((g) => g.category !== guide.category)].slice(0, 2);
  const contents = [...guide.sections.map((s) => s.heading), ...(guide.checklist ? ["Your checklist"] : [])];

  return (
    <>
      <PageTop>
        <div className="mx-auto flex max-w-[900px] flex-col items-center gap-6 text-center">
          <GuideMeta guide={guide} />
          <Words as="h1" text={guide.title} className="t-h1" />
          <p className="t-lead max-w-[680px] text-muted">{guide.intro}</p>
        </div>
        {/* Portraits sit beside the facts on desktop: a wide banner would cut the head off. */}
        <div className={`mt-10 grid gap-4 md:gap-6 lg:mt-14 ${portrait ? "lg:grid-cols-2" : ""}`}>
          <div className="relative h-[280px] overflow-hidden rounded-3xl md:h-[440px] lg:h-[520px]">
            <Photo name={guide.photo} alt={guide.alt} sizes={portrait ? "(min-width: 1024px) 648px, 100vw" : "(min-width: 1366px) 1320px, 100vw"} className="object-top" priority />
          </div>
          <dl className={`grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-line ${portrait ? "" : "lg:grid-cols-4"}`}>
            {guide.keyFacts.map((f) => (
              <div key={f.label} className="flex flex-col justify-end bg-white p-5 md:p-8">
                <dt className="t-small text-muted">{f.label}</dt>
                <dd className="mt-1 font-semibold md:text-xl/7">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-14 grid gap-10 lg:mt-24 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-20">
          <nav aria-label="In this guide" className="lg:sticky lg:top-28 lg:self-start">
            <p className="t-small font-medium text-muted">In this guide</p>
            <ol className="mt-3 border-l-2 border-line">
              {contents.map((c) => (
                <li key={c}>
                  <a href={`#${anchor(c)}`} className="-ml-0.5 flex min-h-11 items-center border-l-2 border-transparent py-2 pl-4 font-medium transition-colors duration-300 hover:border-orange">
                    {c}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <article className="flex max-w-[760px] flex-col gap-14">
            {guide.sections.map((s) => (
              <Block key={s.heading} section={s} />
            ))}
            {guide.checklist && <Checklist slug={guide.slug} items={guide.checklist} />}
            <footer className="border-t-2 border-line pt-8">
              <p className="t-small text-muted">Figures checked on {factsChecked}. This guide is general information, not tax or legal advice.</p>
              <ul className="mt-4 flex flex-col gap-3">
                {guide.sources.map((s) => (
                  <li key={s.href}>
                    <TextLink to={s.href}>{s.label}</TextLink>
                  </li>
                ))}
              </ul>
              <Button to={guide.next.to} className="mt-10">
                {guide.next.label}
              </Button>
            </footer>
          </article>
        </div>
      </PageTop>
      <Section tone="peach">
        <h2 className="t-h3">Read next</h2>
        <div className="mt-8 grid gap-4 md:gap-6 lg:grid-cols-2">
          {related.map((g) => (
            <GuideRow key={g.slug} guide={g} />
          ))}
        </div>
      </Section>
    </>
  );
}

function Block({ section: s }: { section: GuideSection }) {
  return (
    <section>
      <h2 id={anchor(s.heading)} className="t-h3">
        {s.heading}
      </h2>
      {s.text?.map((t) => (
        <p key={t} className="t-lead mt-5 text-muted">
          {t}
        </p>
      ))}
      {s.list && (
        <ul className="t-lead mt-5 flex list-disc flex-col gap-3 pl-6 marker:text-orange">
          {s.list.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      )}
      {s.steps && (
        <ol className="mt-6 flex flex-col">
          {s.steps.map((step, i) => (
            <li key={step} className="t-lead grid grid-cols-[44px_1fr] border-t-2 border-line py-5">
              <span className="font-semibold text-ember">{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      )}
      {s.table && (
        <div className="mt-6 overflow-hidden rounded-3xl bg-white px-4 py-2 md:px-8 md:py-4">
          <table className="w-full text-left max-md:text-[15px]/6">
            <thead className="t-small text-muted">
              <tr>
                {s.table.head.map((h) => (
                  <th key={h} scope="col" className="py-3 pr-3 align-bottom font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.table.rows.map((row) => (
                <tr key={row.join()} className="border-t-2 border-line align-top">
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="py-4 pr-3 font-semibold">
                        {cell}
                      </th>
                    ) : (
                      <td key={i} className="py-4 pr-3 text-muted">
                        {cell || "Nothing extra"}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {s.tip && (
        <p className="mt-6 flex gap-3 rounded-2xl bg-peach p-5">
          <InfoIcon className="mt-[3px] shrink-0" />
          {s.tip}
        </p>
      )}
    </section>
  );
}

/** Ticks are kept in this browser only, so the list survives a reload. */
function Checklist({ slug, items }: { slug: string; items: string[] }) {
  const key = `fennick-checklist-${slug}`;
  const [ticked, setTicked] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
      if (Array.isArray(saved)) setTicked(items.filter((i) => saved.includes(i)));
    } catch {
      // Storage can be blocked. The list still works for this visit.
    }
  }, [key, items]);

  const toggle = (item: string) => {
    const next = ticked.includes(item) ? ticked.filter((t) => t !== item) : [...ticked, item];
    setTicked(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Same as above.
    }
  };

  return (
    <section>
      <h2 id="your-checklist" className="t-h3">
        Your checklist
      </h2>
      <div className="mt-6 rounded-3xl bg-ink p-5 text-white md:p-8">
        <p className="flex items-center justify-between font-medium" aria-live="polite">
          {ticked.length === items.length ? "All done. Go and file it." : `${ticked.length} of ${items.length} done`}
        </p>
        <div className="mt-4 h-2 overflow-hidden rounded bg-coal-line">
          <div className="h-full origin-left bg-orange transition-transform duration-500 ease-out-soft" style={{ transform: `scaleX(${ticked.length / items.length})` }} />
        </div>
        <ul className="mt-4">
          {items.map((item) => {
            const on = ticked.includes(item);
            return (
              <li key={item} className="border-coal-line not-first:border-t-2">
                <label className="flex min-h-14 cursor-pointer items-center gap-4 py-3">
                  <input type="checkbox" checked={on} onChange={() => toggle(item)} className="peer sr-only" />
                  <span className={`grid size-7 shrink-0 place-items-center rounded-full border-2 outline-orange transition-colors duration-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 ${on ? "border-orange bg-orange text-ink" : "border-stone text-transparent"}`}>
                    <CheckIcon size={14} strokeWidth={2} />
                  </span>
                  <span className={on ? "text-stone line-through" : ""}>{item}</span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
