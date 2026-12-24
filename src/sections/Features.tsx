import { useRef, type CSSProperties } from "react";
import { ExpensesWidget, InvoiceWidget, TaxPotWidget } from "../components/FeatureWidgets";
import { Photo } from "../components/Photo";
import { CenterHeader, CheckList, TextLink } from "../components/ui";
import { features, type FeatureTone } from "../data/home";
import { gsap, prefersReducedMotion, useIsoLayoutEffect } from "../lib/motion";

const tones: Record<FeatureTone, { card: string; tag: string; body: string }> = {
  white: { card: "bg-white", tag: "bg-sand", body: "text-muted" },
  ink: { card: "bg-ink text-white", tag: "bg-coal", body: "text-stone" },
  peach: { card: "bg-peach", tag: "bg-white", body: "text-muted" },
};

const widgets = { invoicing: InvoiceWidget, "tax-pot": TaxPotWidget, expenses: ExpensesWidget };

export function Features() {
  const list = useRef<HTMLUListElement>(null);

  // Each card steps back a little as the next one slides over it.
  useIsoLayoutEffect(() => {
    if (!list.current || prefersReducedMotion() || !window.matchMedia("(min-width: 1024px) and (min-height: 700px)").matches) return;
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".stack-card");
      items.slice(0, -1).forEach((item, i) => {
        gsap.to(item.firstElementChild, {
          scale: 0.94,
          ease: "none",
          scrollTrigger: { trigger: items[i + 1], start: "top bottom", end: "top 25%", scrub: true },
        });
      });
    }, list);
    return () => ctx.revert();
  }, []);

  return (
    <section data-section="03" className="section-y">
      <div className="wrap flex flex-col gap-10 lg:gap-16">
        <CenterHeader no="01" eyebrow="Features" title="Invoicing, tax and expenses in one freelance bank account">
          Fennick replaces the spreadsheet, the invoicing app and the savings jar you keep forgetting about. Everything lives in one UK business current account.
        </CenterHeader>
        <ul ref={list} className="flex flex-col gap-6">
          {features.map((f, i) => {
            const tone = tones[f.tone];
            const Widget = widgets[f.id];
            return (
              <li key={f.id} className="stack-card" style={{ "--i": i } as CSSProperties}>
                <article className={`grid gap-4 rounded-3xl p-3 md:p-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:grid-cols-[592px_1fr] ${tone.card}`}>
                  <div className="flex flex-col items-start justify-between gap-8 p-4 pb-6 md:p-10">
                    <div className="flex max-w-[512px] flex-col items-start gap-5">
                      <p className={`t-small flex items-center gap-2 rounded-[20px] px-3.5 py-2 font-medium ${tone.tag}`}>
                        <f.Icon size={16} />
                        <span className="whitespace-pre">
                          0{i + 1}
                          {"  ·  "}
                          {f.tag}
                        </span>
                      </p>
                      <h3 className="t-h3">{f.title}</h3>
                      <p className={`t-lead ${tone.body}`}>{f.body}</p>
                      <CheckList items={f.bullets} />
                    </div>
                    <TextLink to={f.link.to}>{f.link.label}</TextLink>
                  </div>
                  <div className="relative flex min-h-[420px] items-end rounded-2xl p-4 md:min-h-[504px] md:p-6">
                    <div data-parallax-img="0.92" className="absolute inset-0 overflow-hidden rounded-2xl">
                      <Photo name={f.photo} alt={f.alt} sizes="(min-width: 1024px) 700px, 760px" />
                    </div>
                    <div data-parallax="1.08" className="relative">
                      <Widget />
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
