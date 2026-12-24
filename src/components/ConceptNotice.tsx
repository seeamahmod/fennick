import type { ReactNode } from "react";
import { InfoIcon } from "./icons";

/** Plain statement near the top of the pages where a visitor could mistake Fennick for a real bank. */
export function ConceptNotice({ children, tone = "light" }: { children?: ReactNode; tone?: "light" | "dark" }) {
  return (
    <aside
      aria-label="About this website"
      className={`flex max-w-[720px] gap-3 rounded-2xl px-5 py-4 ${tone === "dark" ? "bg-coal text-white" : "bg-peach text-ink"}`}
    >
      <InfoIcon className="mt-[3px] shrink-0" />
      <p>
        <strong className="font-semibold">Fennick is a concept website, not a real bank.</strong> It is not authorised or regulated by the FCA.{" "}
        {children ?? "You cannot open an account, move money or log in here."}
      </p>
    </aside>
  );
}
