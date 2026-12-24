import { useId, useState, type ReactNode } from "react";
import { MinusIcon, PlusIcon } from "./icons";

type Item = { q: string; a: ReactNode };

/** One panel open at a time. Each question is a heading with a button inside. */
export function Accordion({ items, initial = 0, level = 3 }: { items: Item[]; initial?: number | null; level?: 2 | 3 }) {
  const [open, setOpen] = useState<number | null>(initial);
  const id = useId();
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <div className="flex flex-col gap-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="rounded-3xl bg-white px-5 py-4 md:px-8 md:py-6">
            <Heading>
              <button
                type="button"
                id={`${id}q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex min-h-11 w-full items-center justify-between gap-6 text-left md:min-h-10"
              >
                <span className="text-lg/6 font-semibold md:text-xl/7">{item.q}</span>
                <span className={`grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-300 ${isOpen ? "bg-ink text-white" : "bg-sand group-hover:bg-line"}`}>
                  {isOpen ? <MinusIcon /> : <PlusIcon />}
                </span>
              </button>
            </Heading>
            <div id={`${id}a${i}`} role="region" aria-labelledby={`${id}q${i}`} data-open={isOpen} className="fold">
              <div>
                <div className="pt-3 leading-[26px] text-muted">{item.a}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
