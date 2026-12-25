import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../lib/motion";
import { ArrowLeftIcon, ArrowRightIcon } from "./icons";

/** Full-bleed swiping with a peek of the next card on phones and tablets, clipped to the container on desktop. */
export const railStyle =
  "rail -mx-5 snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 md:-mx-8 md:scroll-px-8 md:gap-6 md:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0";

/** Moves a horizontal list one column at a time and knows when it has reached either end. */
export function useRail() {
  const ref = useRef<HTMLUListElement>(null);
  /** Column the rail is moving towards, so quick clicks add up. */
  const goal = useRef<number | null>(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let settled: ReturnType<typeof setTimeout>;
    const measure = () => {
      const start = el.scrollLeft < 2;
      const end = el.scrollLeft > el.scrollWidth - el.clientWidth - 2;
      setEnds((old) => (old.start === start && old.end === end ? old : { start, end }));
    };
    const onScroll = () => {
      measure();
      clearTimeout(settled);
      settled = setTimeout(() => (goal.current = null), 150);
    };
    measure();
    el.addEventListener("scroll", onScroll, { passive: true });
    const resize = new ResizeObserver(measure);
    resize.observe(el);
    return () => {
      clearTimeout(settled);
      el.removeEventListener("scroll", onScroll);
      resize.disconnect();
    };
  }, []);

  const move = (by: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const [first, second] = el.children as unknown as HTMLElement[];
    const step = second.offsetLeft - first.offsetLeft;
    const last = Math.ceil((el.scrollWidth - el.clientWidth) / step - 0.02);
    goal.current = Math.max(0, Math.min(last, (goal.current ?? Math.round(el.scrollLeft / step)) + by));
    el.scrollTo({ left: goal.current * step, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return { ref, ends, move };
}

const button =
  "grid size-11 place-items-center rounded-full bg-ink text-white transition-colors sm:size-13 duration-300 hover:bg-orange aria-disabled:cursor-default aria-disabled:bg-line aria-disabled:text-muted";

/** Stays focusable at the ends (aria-disabled), so keyboard users do not lose their place. */
export function RailButtons({ rail, of }: { rail: ReturnType<typeof useRail>; of: string }) {
  return (
    <div role="group" aria-label={`Browse ${of}`} className="flex shrink-0 gap-2">
      <button type="button" aria-label={`Previous ${of}`} aria-disabled={rail.ends.start} onClick={() => rail.move(-1)} className={button}>
        <ArrowLeftIcon size={20} />
      </button>
      <button type="button" aria-label={`Next ${of}`} aria-disabled={rail.ends.end} onClick={() => rail.move(1)} className={button}>
        <ArrowRightIcon size={20} />
      </button>
    </div>
  );
}
