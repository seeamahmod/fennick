import { RailButtons, railStyle, useRail } from "../components/Rail";
import { StoryCard } from "../components/StoryCard";
import { SplitHeader, Stars } from "../components/ui";
import { stories } from "../data/stories";

export function Stories() {
  const rail = useRail();
  return (
    <section data-section="05" className="section-y">
      <div className="wrap flex flex-col gap-10 lg:gap-14">
        <SplitHeader no="03" eyebrow="Freelancer stories" title="Loved by 120,000 freelancers across the UK">
          <div className="flex shrink-0 items-center justify-between gap-3 lg:flex-col-reverse lg:gap-6 lg:items-end">
            <div className="flex items-center gap-4">
              <p className="text-[3.5rem]/[3.75rem] font-semibold tracking-[-0.03em]">4.8</p>
              <div className="flex flex-col gap-1">
                <Stars />
                <p className="t-small text-muted">38,000 App Store reviews</p>
              </div>
            </div>
            <RailButtons rail={rail} of="stories" />
          </div>
        </SplitHeader>
        <ul ref={rail.ref} data-stagger className={`flex ${railStyle}`}>
          {stories.map((s) => (
            <li key={s.slug} className="w-[84%] shrink-0 snap-start sm:w-[384px] lg:w-[calc((100%-48px)/3)]">
              <StoryCard story={s} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
