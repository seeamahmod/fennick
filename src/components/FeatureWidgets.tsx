import { useEffect, useRef, useState, type ReactNode } from "react";
import { prefersReducedMotion, useSeen } from "../lib/motion";
import { BellIcon } from "./icons";
import { Rolling } from "./Rolling";
import { CheckDot } from "./ui";

/** Switches to true `delay` ms after the widget comes into view. The page is rendered in its final state for readers without scripts. */
function useSettled(delay: number) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useSeen(ref);
  const [phase, setPhase] = useState<"static" | "waiting" | "done">("static");

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (!seen) return setPhase("waiting");
    const t = setTimeout(() => setPhase("done"), delay);
    return () => clearTimeout(t);
  }, [seen, delay]);

  return { ref, settled: phase !== "waiting", moving: phase === "done" };
}

const Card = ({ children, cardRef }: { children: ReactNode; cardRef: React.Ref<HTMLDivElement> }) => (
  <div ref={cardRef} className="flex w-[280px] max-w-full flex-col gap-3 rounded-2xl bg-white p-5 text-ink shadow-float">
    {children}
  </div>
);

export function InvoiceWidget() {
  const { ref, settled } = useSettled(350);
  return (
    <Card cardRef={ref}>
      <p className="t-small flex items-center justify-between font-medium text-muted">
        Invoice #0147
        <span className={`rounded-xl bg-peach px-2.5 py-0.5 text-orange transition-[scale,opacity] duration-500 ease-settle ${settled ? "" : "scale-50 opacity-0"}`}>Sent</span>
      </p>
      <Rolling value={settled ? "£2,400.00" : "£0,000.00"} className="t-amount" />
      <p className="t-small text-muted">Thistle Studio · due 18 Dec</p>
      <div className="h-0.5 bg-line" />
      <p className="t-small flex items-center gap-2 font-medium">
        <BellIcon size={16} />
        Reminder goes out in 3 days
      </p>
    </Card>
  );
}

/** 24% of the £2,400 invoice drops into the pot, the digits roll on by £576 and the bar fills. */
export function TaxPotWidget() {
  const { ref, settled, moving } = useSettled(700);
  return (
    <div className="relative">
      <span
        aria-hidden="true"
        className={`t-small absolute top-0 left-5 z-10 rounded-full bg-orange px-3 py-1.5 font-semibold text-ink opacity-0 ${moving ? "animate-[drop-in_1.1s_var(--ease-out-soft)]" : ""}`}
      >
        +£576.00
      </span>
      <Card cardRef={ref}>
        <p className="t-small flex justify-between font-medium text-muted">
          Tax pot <span className="text-orange">24% auto</span>
        </p>
        <Rolling value={settled ? "£6,312.40" : "£5,736.40"} className="t-amount" />
        <div className="h-2 overflow-hidden rounded bg-line">
          <div className={`h-full w-[68.5%] origin-left rounded bg-orange transition-transform delay-200 duration-1000 ease-out-soft ${settled ? "" : "scale-x-85"}`} />
        </div>
        <p className="t-small text-muted">69% of your estimated £9,212 bill</p>
      </Card>
    </div>
  );
}

export function ExpensesWidget() {
  const { ref, settled } = useSettled(500);
  return (
    <Card cardRef={ref}>
      <p className="t-small flex items-center gap-2 font-medium">
        <span className={`transition-[scale,rotate] duration-700 ease-settle ${settled ? "" : "scale-0 -rotate-90"}`}>
          <CheckDot />
        </span>
        Receipt matched
      </p>
      <Rolling value={settled ? "£86.20" : "£00.00"} className="t-amount" />
      <p className="t-small text-muted">New Covent Garden Market · Stock & materials</p>
    </Card>
  );
}
