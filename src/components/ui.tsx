import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRightIcon, CheckIcon, StarFilledIcon } from "./icons";
import { Words } from "./Words";

type Tone = "primary" | "white" | "sand";

const pill: Record<Tone, string> = {
  primary: "bg-ink text-white",
  white: "bg-white text-ink",
  sand: "bg-sand text-ink",
};

type ButtonProps = { children: ReactNode; to?: string; tone?: Tone; type?: "button" | "submit"; onClick?: () => void; className?: string };

/** The 52px pill with a round arrow. Renders a link with `to`, a button without. */
export function Button({ children, to, tone = "primary", type = "button", onClick, className = "" }: ButtonProps) {
  const classes = `group inline-flex h-13 items-center justify-between gap-4 rounded-full py-2 pl-6 pr-2 font-semibold whitespace-nowrap ${pill[tone]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <span className={`relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full text-white ${tone === "primary" ? "bg-orange" : "bg-ink"}`}>
        <ArrowUpRightIcon size={16} className="transition-transform duration-500 ease-out-soft group-hover:translate-x-7 group-hover:-translate-y-7" />
        <ArrowUpRightIcon size={16} className="absolute -translate-x-7 translate-y-7 transition-transform duration-500 ease-out-soft group-hover:translate-x-0 group-hover:translate-y-0" />
      </span>
    </>
  );
  return to ? (
    <Link to={to} className={classes}>
      {inner}
    </Link>
  ) : (
    <button type={type} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}

const linkStyle = "group/link inline-flex min-h-6 items-center gap-2 font-semibold";

export function TextLink({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) {
  const inner = (
    <>
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 ease-out-soft group-hover/link:bg-[length:100%_1px]">
        {children}
      </span>
      <ArrowUpRightIcon size={16} className="mx-px shrink-0 transition-transform duration-500 ease-out-soft group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
    </>
  );
  return to.startsWith("http") ? (
    <a href={to} target="_blank" rel="noopener noreferrer" className={`${linkStyle} ${className}`}>
      {inner}
    </a>
  ) : (
    <Link to={to} className={`${linkStyle} ${className}`}>
      {inner}
    </Link>
  );
}

export function Eyebrow({ no, children, tone = "ink" }: { no?: string; children: ReactNode; tone?: "ink" | "light" | "on-orange" }) {
  return (
    <p className="t-small flex gap-2.5 font-medium">
      {no && <span className={tone === "on-orange" ? "text-ink" : "text-orange"}>[ {no} ]</span>}
      <span className={`tracking-[0.06em] uppercase ${tone === "light" ? "text-white" : "text-ink"}`}>{children}</span>
    </p>
  );
}

/** Heading on the left, supporting copy or a link on the right, both sitting on the same baseline. */
export function SplitHeader({ no, eyebrow, title, children, tone = "ink" }: { no?: string; eyebrow: string; title: string; children?: ReactNode; tone?: "ink" | "light" }) {
  return (
    <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-16">
      <div className="flex max-w-[680px] flex-col gap-5">
        <Eyebrow no={no} tone={tone}>
          {eyebrow}
        </Eyebrow>
        <Words text={title} className="t-h2" />
      </div>
      {children}
    </div>
  );
}

export function CenterHeader({ no, eyebrow, title, children, width = "max-w-[840px]" }: { no?: string; eyebrow: string; title: string; children?: ReactNode; width?: string }) {
  return (
    <div className={`mx-auto flex flex-col items-center gap-5 text-center ${width}`}>
      <Eyebrow no={no}>{eyebrow}</Eyebrow>
      <Words text={title} className="t-h2" />
      {children && <p className="t-lead max-w-[620px] text-muted">{children}</p>}
    </div>
  );
}

export function CheckDot({ tone = "orange" }: { tone?: "orange" | "ink" }) {
  return (
    <span className={`grid size-6 shrink-0 place-items-center rounded-full text-white ${tone === "orange" ? "bg-orange" : "bg-ink"}`}>
      <CheckIcon size={12} strokeWidth={2} />
    </span>
  );
}

export function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-col gap-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <CheckDot />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Stars() {
  return (
    <span className="flex gap-0.5 text-orange" role="img" aria-label="5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <StarFilledIcon key={i} size={16} />
      ))}
    </span>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="t-small rounded-[14px] bg-peach px-3 py-1 font-medium text-orange">{children}</span>;
}

const chipActive = { white: "bg-ink text-white", sand: "bg-ink text-white", dark: "bg-white text-ink" };
const chipIdle = { white: "bg-sand hover:bg-line", sand: "bg-white hover:bg-line", dark: "bg-coal-line text-white hover:bg-muted" };

/** Small filter or choice pill. `on` names the surface behind it. */
export function Chip({ active, onClick, children, on = "white" }: { active: boolean; onClick: () => void; children: ReactNode; on?: "white" | "sand" | "dark" }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`t-small min-h-11 rounded-full px-[18px] py-2.5 font-medium whitespace-nowrap transition-colors duration-300 md:min-h-10 ${active ? chipActive[on] : chipIdle[on]}`}
    >
      {children}
    </button>
  );
}
