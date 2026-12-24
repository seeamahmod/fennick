import { SplitHeader } from "../components/ui";
import { securityCards } from "../data/home";

export function Security() {
  return (
    <section data-section="07" className="section-y bg-ink text-white">
      <div className="wrap flex flex-col gap-10 lg:gap-16">
        <SplitHeader no="05" eyebrow="Security" title="Your business money, protected at every step" tone="light">
          <p className="t-lead max-w-[620px] text-stone lg:w-[380px] lg:shrink-0">
            Fennick Ltd is authorised by the Financial Conduct Authority. Your balance is held with our UK partner bank and protected by the FSCS up to £120,000.
          </p>
        </SplitHeader>
        <ul data-stagger className="grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
          {securityCards.map(({ Icon, title, body }) => (
            <li key={title} className="flex flex-col gap-8 rounded-3xl bg-coal p-6 md:p-8 xl:gap-14">
              <span className="grid size-12 place-items-center rounded-full bg-orange">
                <Icon size={22} />
              </span>
              <div className="flex max-w-[360px] flex-col gap-2.5 xl:max-w-[226px]">
                <h3 className="t-card">{title}</h3>
                <p className="text-stone">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
