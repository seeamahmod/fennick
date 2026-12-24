/** The Fennick card. No number or name on it, on purpose. */
export function DebitCard({ frozen = false, className = "" }: { frozen?: boolean; className?: string }) {
  return (
    <div
      role="img"
      aria-label={frozen ? "Fennick debit card, frozen" : "Fennick debit card"}
      className={`relative flex aspect-[1.586] w-full flex-col justify-between overflow-hidden rounded-3xl bg-ink p-[7%] text-white shadow-float ${className}`}
    >
      <span className="absolute -right-[18%] -bottom-[42%] aspect-square w-[72%] rounded-full bg-orange" />
      <span className="relative text-[clamp(1.5rem,2.4vw,2.25rem)] leading-none font-semibold tracking-[-0.04em]">fennick</span>
      <span className="relative flex items-end justify-between">
        <span className="t-small font-medium text-stone">Business debit</span>
        <span className="t-small font-semibold text-ink">Concept card</span>
      </span>
      <span
        aria-hidden="true"
        className={`absolute inset-0 grid place-items-center bg-white/70 text-xl font-semibold text-ink backdrop-blur-md transition-[clip-path] duration-700 ease-out-soft ${frozen ? "[clip-path:inset(0)]" : "[clip-path:inset(0_100%_0_0)]"}`}
      >
        Frozen
      </span>
    </div>
  );
}
